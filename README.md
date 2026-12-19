
# Kane Dimsum Stock Management System

**Digitalisasi Pencatatan dan Pemantauan Stok Bahan Baku untuk Memastikan Ketersediaan Bahan Produksi Dimsum Mentai pada Kane Dimsum**

Capstone Project ASAH 2026 · Tim Kane Dimsum

---

## Tentang Proyek

Kane Dimsum Stock Management System merupakan aplikasi berbasis web yang dikembangkan untuk membantu UMKM Kane Dimsum dalam mengelola dan memantau persediaan bahan baku secara digital.

Sebelumnya, pencatatan stok bahan baku masih dilakukan secara manual menggunakan media kertas. Kondisi tersebut berpotensi menyebabkan kesalahan pencatatan, ketidaksesuaian antara stok fisik dan catatan, serta keterlambatan dalam mengetahui bahan baku yang mulai menipis.

Melalui aplikasi ini, proses pengelolaan persediaan dilakukan secara lebih terstruktur, mulai dari pengelolaan data bahan baku, pencatatan stok masuk dan keluar, pemeriksaan stok opname, hingga pemantauan riwayat pergerakan persediaan.

Selain fitur manajemen stok, proyek ini mengintegrasikan Data Science dan Generative AI untuk mendukung analisis penjualan, forecasting, serta penyediaan informasi melalui chatbot.

## Permasalahan yang Diselesaikan

Beberapa permasalahan yang menjadi dasar pengembangan sistem ini adalah:

1. **Pencatatan stok masih manual.** Penggunaan media kertas berisiko menimbulkan kesalahan pencatatan dan perbedaan informasi antara catatan dengan kondisi fisik.
2. **Pemantauan persediaan belum terstruktur.** Pengguna membutuhkan waktu untuk mengetahui kondisi stok dan mengidentifikasi bahan baku yang mulai menipis.
3. **Riwayat pergerakan stok sulit ditelusuri.** Pencatatan stok masuk dan keluar perlu dikelola agar perubahan jumlah persediaan dapat diketahui.
4. **Informasi kedaluwarsa perlu dipantau.** Informasi batch dan tanggal kedaluwarsa diperlukan untuk membantu pengawasan bahan baku.
5. **Analisis penjualan membutuhkan pengolahan data.** Data transaksi dapat dimanfaatkan untuk memahami pola penjualan dan memperkirakan permintaan pada periode berikutnya.

Sistem dikembangkan untuk membantu proses pencatatan, pemantauan, dan penyediaan informasi tersebut melalui satu aplikasi yang terintegrasi.

## Fitur Utama

### 1. Stock Management System - Fullstack Development

- **Login dan Logout:** Mengelola autentikasi pengguna untuk mengakses aplikasi.
- **Dashboard Bahan Baku:** Menampilkan ringkasan kondisi persediaan bahan baku.
- **Manajemen Data Bahan Baku:** Mengelola nama, kategori, satuan, dan batas minimum stok.
- **Persediaan Bahan Baku:** Menampilkan jumlah dan kondisi persediaan.
- **Stok Masuk:** Mencatat penerimaan bahan baku beserta informasi batch dan tanggal kedaluwarsa.
- **Stok Keluar:** Mencatat pengeluaran bahan baku berdasarkan kebutuhan operasional.
- **Stok Opname:** Membandingkan stok sistem dengan stok fisik dan mencatat penyesuaian.
- **Riwayat Pergerakan Stok:** Menampilkan riwayat transaksi stok masuk, stok keluar, dan penyesuaian.
- **Notifikasi Stok Menipis:** Memberikan informasi ketika persediaan mencapai atau berada di bawah batas minimum.
- **Laporan Stok:** Menyediakan rekapitulasi persediaan dan fasilitas ekspor laporan.

### 2. Generative AI - Next-Gen AI Engineer

- **AI Chatbot:** Membantu pengguna memperoleh informasi terkait stok dan operasional Kane Dimsum melalui bahasa alami.
- **Intent Classification:** Mengidentifikasi maksud pertanyaan pengguna untuk menentukan alur pemrosesan chatbot.
- **Retrieval-Augmented Generation (RAG):** Mengambil informasi dari dokumen internal sebagai konteks jawaban chatbot.
- **Database Context Integration:** Menggunakan informasi persediaan, batch, dan riwayat stok yang dikirimkan oleh backend.
- **Guardrail Chatbot:** Membatasi jawaban chatbot pada ruang lingkup usaha Kane Dimsum dan menolak pertanyaan di luar konteks.
- **Forecasting SARIMA:** Menghasilkan estimasi penjualan harian agregat untuk 14 hari ke depan.

### 3. Data Science

- **Data Wrangling:** Membersihkan dan menyiapkan dataset penjualan sebelum digunakan dalam analisis.
- **Exploratory Data Analysis (EDA):** Mengidentifikasi karakteristik dan pola penjualan.
- **Business Analysis:** Menganalisis omzet, jumlah transaksi, produk terjual, kategori produk, dan pola penjualan.
- **Dashboard Analisis Penjualan:** Menampilkan indikator dan visualisasi data penjualan.
- **Forecasting Random Forest:** Memperkirakan jumlah penjualan setiap produk untuk periode November 2026 hingga Januari 2027.
- **Analisis dan Rekomendasi Kebutuhan Stok:** Memanfaatkan informasi penjualan sebagai salah satu pendukung perencanaan persediaan.

## Dataset

### Dataset Penjualan

Dataset utama diperoleh secara langsung dari pihak UMKM Kane Dimsum melalui hasil ekspor sistem kasir atau Point of Sale (POS).

Data yang digunakan merupakan data transaksi asli Kane Dimsum Cabang Renon, Denpasar, Bali, dengan periode Januari-Oktober 2026.

Setiap file Excel memiliki dua sheet utama:

- **Transaksi:** Berisi informasi umum transaksi, seperti tanggal, waktu, informasi pembeli, diskon, pajak, dan total pembayaran.
- **Detail Transaksi:** Berisi rincian barang yang terjual, seperti nama produk, kuantitas, satuan, harga, diskon, dan subtotal.

| Keterangan | Deskripsi |
|---|---|
| Nama Dataset | Dataset Penjualan Kane Dimsum |
| Sumber Data | Sistem POS Kane Dimsum |
| Cabang | Renon, Denpasar, Bali |
| Periode | Januari-Oktober 2026 |
| Format Awal | Excel (.xlsx) |
| Jumlah File | 10 file bulanan |
| Status Data | Data asli UMKM |
| Kondisi Awal | Data mentah (*raw data*) |

Dataset digunakan untuk proses data wrangling, analisis penjualan, pengembangan model forecasting, dan kebutuhan pengembangan AI Service.

**Tautan Dataset:** [Google Drive - Dataset Penjualan Kane Dimsum](https://drive.google.com/drive/folders/1LhRJtECOqQUg1cuJSmK-3jVAH92jEQOW?hl=ID)

Dataset merupakan data internal milik Kane Dimsum yang diperoleh untuk keperluan proyek ASAH 2026. Penggunaan dan distribusinya tetap memperhatikan izin serta kerahasiaan data dari pihak UMKM.

## Arsitektur Sistem

Kane Dimsum Stock Management System menggunakan arsitektur yang terdiri dari frontend, backend, database, layanan AI, dan komponen Data Science.

Frontend berfungsi sebagai antarmuka pengguna. Backend menangani proses bisnis dan komunikasi dengan database, sekaligus menjadi penghubung antara aplikasi dengan AI Service.

Sementara itu, tim Data Science mengolah dataset penjualan dan menghasilkan model forecasting per produk. Hasil forecasting disiapkan dalam bentuk data yang dapat digunakan backend untuk ditampilkan pada aplikasi.

### Diagram Arsitektur

```mermaid
flowchart TB
    U["Pengguna<br/>Pegawai / Owner"]

    subgraph FRONTEND["Frontend - React + Vite"]
        UI["Antarmuka Aplikasi"]
        F1["Dashboard Stok"]
        F2["Master Bahan Baku"]
        F3["Stok Masuk, Keluar, dan Opname"]
        F4["Riwayat dan Laporan"]
        F5["Chatbot AI"]
        F6["Prediksi Penjualan"]
    end

    subgraph BACKEND["Backend - Node.js + Express"]
        API["REST API"]
        AUTH["Authentication & Authorization"]
        CTRL["Controller dan Business Logic"]
        CHAT["Chat Integration"]
        FC["Forecast Controller"]
    end

    DB[("MySQL Database<br/>Users, Materials, Batches,<br/>Stock Transactions, Opname")]

    subgraph AI["AI Service - Python + FastAPI"]
        INTENT["Intent Classification<br/>TF-IDF + Linear SVM"]
        RAG["RAG<br/>Sentence Transformers + ChromaDB"]
        LLM["LLM Chatbot<br/>Gemini / OpenAI"]
        GUARD["Intent & Prompt Guardrail"]
        SARIMA["SARIMA Forecasting<br/>Prediksi Agregat 14 Hari"]
    end

    subgraph DS["Data Science"]
        DATA["Dataset Penjualan POS"]
        WRANGLE["Data Wrangling & EDA"]
        RF["Random Forest Regressor"]
        RESULT["Hasil Forecasting<br/>Per Produk<br/>Nov 2026 - Jan 2027"]
    end

    JSON["backend/data/forecasting_data.json"]

    U --> UI
    UI --> F1
    UI --> F2
    UI --> F3
    UI --> F4
    UI --> F5
    UI --> F6

    UI <-->|HTTP Request / Response| API
    API --> AUTH
    AUTH --> CTRL
    CTRL <-->|Query dan Update| DB

    CTRL --> CHAT
    CHAT -->|Konteks stok, batch,<br/>riwayat, dan percakapan| INTENT
    INTENT --> GUARD
    GUARD --> RAG
    RAG --> LLM
    LLM --> CHAT
    CHAT --> API

    INTENT -.->|Pertanyaan di luar konteks| GUARD

    DATA --> WRANGLE
    WRANGLE --> RF
    RF --> RESULT
    RESULT --> JSON
    JSON --> FC
    FC --> API

    SARIMA -.->|Forecasting agregat<br/>14 hari| AI
```

### Penjelasan Alur Sistem

**1. Pengelolaan Persediaan**

Pengguna berinteraksi dengan aplikasi melalui frontend React. Ketika pengguna melakukan pencatatan atau meminta informasi stok, frontend mengirimkan HTTP request ke backend Express.

Backend memproses request melalui route dan controller yang sesuai. Selanjutnya, backend berkomunikasi dengan database MySQL untuk mengambil, menambahkan, atau memperbarui data persediaan.

**2. Integrasi Chatbot AI**

Ketika pengguna mengirim pertanyaan melalui chatbot, backend mengambil informasi persediaan yang diperlukan dari database. Informasi tersebut kemudian dikirimkan ke AI Service melalui REST API.

AI Service melakukan klasifikasi intent untuk mengidentifikasi maksud pertanyaan. Pertanyaan yang tidak sesuai dengan konteks usaha akan ditangani oleh guardrail.

Untuk pertanyaan yang didukung, sistem dapat mengambil informasi dari database maupun dokumen internal menggunakan mekanisme RAG. LLM kemudian menyusun jawaban berdasarkan konteks yang tersedia dan mengirimkannya kembali melalui backend ke frontend.

**3. Integrasi Forecasting Data Science**

Tim Data Science melakukan pengolahan dataset penjualan dan mengembangkan model Random Forest Regressor untuk memprediksi jumlah penjualan setiap produk.

Hasil forecasting disiapkan dalam file `backend/data/forecasting_data.json`. Backend membaca data tersebut melalui modul forecasting dan menyediakan hasilnya melalui REST API agar dapat ditampilkan pada halaman prediksi penjualan.

**4. Forecasting pada AI Service**

AI Service juga memiliki model SARIMA yang digunakan untuk memperkirakan penjualan harian secara agregat selama 14 hari ke depan.

Model SARIMA disimpan dalam format PKL dan dimuat kembali menggunakan Joblib. Implementasi dan dokumentasi model ini tersedia pada folder `ai-service/`.

Kedua model forecasting memiliki cakupan berbeda: Random Forest digunakan untuk prediksi per produk, sedangkan SARIMA digunakan untuk prediksi penjualan agregat.

## Teknologi yang Digunakan

| Tim | Komponen | Teknologi | Kegunaan |
|---|---|---|---|
| Fullstack | Frontend | React.js | Membangun antarmuka aplikasi. |
| Fullstack | Build Tool | Vite | Development server dan proses build frontend. |
| Fullstack | Styling | Tailwind CSS | Mengatur tampilan dan tata letak aplikasi. |
| Fullstack | HTTP Client | Axios | Komunikasi frontend dengan backend. |
| Fullstack | Chart | Recharts | Menampilkan visualisasi data dan prediksi. |
| Fullstack | Backend | Node.js dan Express.js | Menyediakan REST API dan mengelola proses bisnis. |
| Fullstack | Authentication | JWT dan bcrypt | Autentikasi dan pengamanan password. |
| Fullstack | Validation & Security | Joi dan Helmet | Validasi input dan pengamanan HTTP header. |
| Fullstack | Database | MySQL | Menyimpan data pengguna dan persediaan. |
| Generative AI | Programming | Python | Pengembangan layanan AI. |
| Generative AI | API Framework | FastAPI | Menyediakan REST API untuk model AI. |
| Generative AI | Forecasting | SARIMA dan Statsmodels | Prediksi penjualan agregat. |
| Generative AI | Intent Classification | Scikit-learn dan Linear SVM | Klasifikasi maksud pertanyaan. |
| Generative AI | Embedding | Sentence Transformers | Mengubah teks menjadi embedding. |
| Generative AI | Vector Database | ChromaDB | Menyimpan dan mencari embedding dokumen. |
| Generative AI | Language Model | Google Gemini dan OpenAI | Menghasilkan jawaban chatbot. |
| Generative AI | RAG | Retrieval-Augmented Generation | Mengambil konteks dari dokumen internal. |
| Data Science | Programming | Python | Pengolahan dan analisis data. |
| Data Science | Data Wrangling | Pandas dan NumPy | Membersihkan dan mentransformasikan data. |
| Data Science | Visualization | Matplotlib dan Seaborn | Visualisasi hasil eksplorasi data. |
| Data Science | Machine Learning | Scikit-learn | Pengembangan model Random Forest Regressor. |
| Data Science | Model Serialization | Joblib | Menyimpan dan memuat model. |
| Data Science | Development Environment | Google Colab | Pengolahan data dan pengembangan model. |

## Struktur Repository

Repository disusun berdasarkan pembagian tanggung jawab pengembangan, yaitu Fullstack Development, Generative AI, Data Science, dan dokumentasi proyek.

```text
kane-dimsum-stock-management-capstone/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── validations/
│   ├── data/
│   │   └── forecasting_data.json
│   ├── scripts/
│   ├── .env.example
│   ├── KONTRAK API.md
│   ├── package.json
│   └── README.md
│
├── ai-service/
│   ├── app/
│   │   ├── chatbot.py
│   │   ├── intent.py
│   │   ├── llm.py
│   │   ├── main.py
│   │   ├── paths.py
│   │   └── rag.py
│   ├── data/
│   │   ├── datasets/
│   │   ├── models/
│   │   ├── processed/
│   │   └── vector_store/
│   ├── docs/
│   │   └── business/
│   ├── scripts/
│   ├── .env.example
│   ├── requirements.txt
│   └── README.md
│
├── data-science/
│   ├── dataset_kotor/
│   ├── dataset_cleaned/
│   ├── models/
│   ├── notebook/
│   ├── visualization/
│   └── README.md
│
├── docs/
│   ├── API_KANE_DIMSUM_APP.pdf
│   ├── FIGMA PROTOTYPE DESIGN.png
│   ├── KAMUS DATA.pdf
│   ├── PANDUAN PEMAKAIAN.pdf
│   └── README.md
│
├── kane_dimsum_db.sql
├── .gitignore
└── README.md
```

## Dokumentasi Setiap Bagian

Untuk mempermudah proses pengembangan dan pemahaman sistem, setiap bagian repository memiliki dokumentasi tersendiri.

| Direktori | Deskripsi | Dokumentasi |
|---|---|---|
| `frontend/` | Antarmuka aplikasi, halaman pengelolaan stok, chatbot, dan prediksi penjualan. | [Frontend README](frontend/README.md) |
| `backend/` | REST API, autentikasi, proses bisnis, pengelolaan database, dan integrasi AI. | [Backend README](backend/README.md) |
| `ai-service/` | Model SARIMA, klasifikasi intent, RAG, chatbot, dan guardrail. | [AI Service README](ai-service/README.md) |
| `data-science/` | Dataset, data wrangling, EDA, visualisasi, dan forecasting Random Forest. | [Data Science README](data-science/README.md) |
| `docs/` | Dokumentasi API, desain antarmuka, kamus data, dan panduan penggunaan. | [Documentation README](docs/README.md) |

### Dokumentasi Pendukung

- [Dokumentasi API Aplikasi](docs/API_KANE_DIMSUM_APP.pdf)
- [Figma Prototype Design](docs/FIGMA%20PROTOTYPE%20DESIGN.png)
- [Kamus Data](docs/KAMUS%20DATA.pdf)
- [Panduan Pemakaian](docs/PANDUAN%20PEMAKAIAN.pdf)
- [Kontrak API Backend](backend/KONTRAK%20API.md)

## Instalasi dan Menjalankan Aplikasi

Setiap komponen memiliki kebutuhan dependency dan konfigurasi environment masing-masing. Sebelum menjalankan aplikasi, pastikan database MySQL telah tersedia dan konfigurasi koneksi telah disesuaikan.

Secara umum, tahapan menjalankan sistem adalah:

1. Clone repository ke perangkat lokal.
2. Siapkan database MySQL dan impor struktur database.
3. Konfigurasikan file `.env` pada frontend, backend, dan AI Service sesuai kebutuhan.
4. Install dependency pada masing-masing direktori.
5. Jalankan backend dan AI Service.
6. Jalankan frontend untuk mengakses aplikasi.

Panduan instalasi dan perintah menjalankan masing-masing komponen tersedia pada dokumentasi berikut:

- [Panduan menjalankan Frontend](frontend/README.md)
- [Panduan menjalankan Backend](backend/README.md)
- [Panduan menjalankan AI Service](ai-service/README.md)
- [Panduan Data Science dan model](data-science/README.md)

## Tim Pengembang

Proyek Kane Dimsum Stock Management System dikembangkan oleh enam anggota tim ASAH 2026 dengan pembagian peran berdasarkan learning path masing-masing.

| No. | Nama Anggota | ID Dicoding | Learning Path | Peran |
|:---:|---|---|---|---|
| 1 | **Hanson Philip** | `FS284B6Y0715` | AI Full-Stack Developer | Member |
| 2 | **Asep Mardianto** | `FS459B6Y0270` | AI Full-Stack Developer | Member |
| 3 | **Abrar Rahman Haqeem Bachrie** | `DS014B6Y0018` | Data Science Specialist | Leader |
| 4 | **I Wayan Arya Wikananda** | `DS014B6Y0766` | Data Science Specialist | Member |
| 5 | **Fahrel Ilham Jaya Kusuma** | `AE284B6Y0544` | Next-Gen AI Engineer | Member |
| 6 | **Muhammad Haikhal Al Hakim** | `AE284B6Y1172` | Next-Gen AI Engineer | Member |

## Batasan dan Pengembangan

Aplikasi ini dikembangkan sebagai prototype sistem manajemen stok bahan baku untuk mendukung kegiatan operasional Kane Dimsum.

Beberapa batasan yang perlu diperhatikan:

- Implementasi sistem berfokus pada pengelolaan persediaan bahan baku pada satu outlet.
- Hasil forecasting penjualan merupakan estimasi berdasarkan data historis dan bukan jaminan jumlah penjualan aktual.
- Forecasting penjualan belum secara langsung menghitung kebutuhan bahan baku setiap produk karena data komposisi bahan atau Bill of Materials (BOM) belum tersedia secara lengkap.
- Jawaban chatbot bergantung pada kelengkapan data database dan dokumen pengetahuan yang diberikan.
- Informasi yang dihasilkan sistem tetap perlu disesuaikan dengan kondisi operasional dan pemeriksaan pengguna.

Pengembangan berikutnya dapat mencakup penambahan data operasional, pengayaan dokumen pengetahuan, pengembangan integrasi forecasting dengan kebutuhan bahan baku, serta peningkatan kemampuan chatbot.

---

**Kane Dimsum Stock Management System - ASAH 2026**

Dikembangkan untuk mendukung pencatatan dan pemantauan persediaan bahan baku Kane Dimsum secara digital.
