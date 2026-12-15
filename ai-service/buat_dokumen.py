import pandas as pd

df = pd.read_csv("data/penjualan.csv", parse_dates=["Tanggal Transaksi"])
df = df[df["Harga"] >= 1000].sort_values("Tanggal Transaksi")
akhir = df.groupby("Nama Barang").last()

with open("docs_usaha/produk.md", "w", encoding="utf-8") as f:
    f.write("# Daftar produk Kane Dimsum\n\n")
    for nama, b in akhir.iterrows():
        f.write(f"{nama} ({b['Kategori Produk']}): harga Rp{int(b['Harga']):,} per {b['Satuan']}.\n\n")

print(f"Berhasil membuat docs_usaha/produk.md dengan {len(akhir)} produk.")
