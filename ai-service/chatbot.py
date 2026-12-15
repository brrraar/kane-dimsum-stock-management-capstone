import json
import joblib
from intent import bersihkan
from llm import TOLAK, tanya
from rag import cari

klasifikasi = joblib.load("data/intent.pkl")
UKURAN_CHUNK = 1000  # pemenang eksperimen RAG (MRR 0.833 vs 0.688)

INTENT_STOK_DB = {
    "informasi_stok",
    "monitoring_persediaan",
    "riwayat_persediaan",
    "informasi_kedaluwarsa",
    "rekomendasi_kebutuhan",
}


def _ringkasan_prediksi():
    try:
        with open("data/forecast.json", encoding="utf-8") as f:
            fc = json.load(f)
        pred_7 = sum(p["pcs"] for p in fc.get("prediksi", [])[:7])
        return f"Prediksi penjualan 7 hari ke depan ({fc.get('model', 'SARIMA')}): {pred_7} pcs dimsum."
    except Exception:
        return ""


def _butuh_konteks_stok(pertanyaan, stok):
    teks = bersihkan(pertanyaan)
    kata_stok = (
        "stok", "sisa", "tersisa", "menipis", "habis", "restock",
        "riwayat", "pergerakan", "produksi", "batch", "kedaluwarsa",
    )
    if any(k in teks for k in kata_stok):
        return True
    return any(s.get("nama", "").lower() in teks for s in stok if s.get("nama"))


def susun_konteks(intent, pertanyaan, stok, riwayat=None, batches=None):
    if intent in INTENT_STOK_DB:
        bagian = []
        baris_stok = [
            f"- {s['nama']}: {s['jumlah']} {s['satuan']} (minimum {s['minimum']} {s['satuan']}, status {s.get('status', 'AMAN' if s['jumlah'] > s['minimum'] else 'MENIPIS')})"
            for s in stok
        ]
        bagian.append("KONDISI STOK BAHAN BAKU:\n" + ("\n".join(baris_stok) or "-"))

        menipis = [s for s in stok if s.get("jumlah", 0) <= s.get("minimum", 0)]
        if menipis:
            baris_tipis = [
                f"- {s['nama']}: sisa {s['jumlah']} {s['satuan']} (minimum {s['minimum']} {s['satuan']}, rekomendasi restock minimal {max(1, round(s['minimum'] * 1.5 - s['jumlah'], 1))} {s['satuan']})"
                for s in menipis
            ]
            bagian.append("STOK MENIPIS / PERLU RESTOCK:\n" + "\n".join(baris_tipis))
        else:
            bagian.append("STOK MENIPIS / PERLU RESTOCK:\nTidak ada bahan baku di bawah batas minimum.")

        if batches:
            baris_batch = [
                f"- {b['kode_batch']} ({b['bahan']}): sisa {b['sisa']} {b['satuan']}, kedaluwarsa {b.get('kedaluwarsa', '-')} ({b.get('status_batch', '-')})"
                for b in batches[:10]
            ]
            bagian.append("DATA BATCH & KEDALUWARSA (FEFO):\n" + "\n".join(baris_batch))

        if riwayat:
            baris_riwayat = [
                f"- [{r['tanggal']} {r.get('waktu', '')}] {r['tipe']} {r['bahan']} {r['jumlah']} {r['satuan']} ({r.get('keterangan', '-')})"
                for r in riwayat[:10]
            ]
            bagian.append("RIWAYAT PERGERAKAN STOK TERBARU:\n" + "\n".join(baris_riwayat))

        ringkasan_fc = _ringkasan_prediksi()
        if ringkasan_fc:
            bagian.append(f"REKOMENDASI PRODUKSI:\n{ringkasan_fc}")

        return "\n\n".join(bagian)

    return "\n---\n".join(cari(pertanyaan, UKURAN_CHUNK))


def jawab(pertanyaan, stok, model="gemini-3.8-flash", riwayat=None, batches=None):
    intent = klasifikasi.predict([bersihkan(pertanyaan)])[0]
    if intent == "lainnya":
        return {"intent": intent, "jawaban": TOLAK}
    if intent not in INTENT_STOK_DB and _butuh_konteks_stok(pertanyaan, stok):
        intent = "informasi_stok"
    konteks = susun_konteks(intent, pertanyaan, stok, riwayat, batches)
    return {"intent": intent, **tanya(model, konteks, pertanyaan)}
