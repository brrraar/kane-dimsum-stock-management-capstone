## Penjelasan Umum

Kane Dimsum Stock Management System merupakan aplikasi berbasis web yang dikembangkan untuk mendukung pengelolaan persediaan bahan baku pada UMKM Kane Dimsum. Aplikasi ini menyediakan sarana pencatatan dan pemantauan stok secara digital sehingga informasi persediaan dapat dikelola dengan lebih terstruktur dan mudah diakses.

Selain pengelolaan stok, aplikasi ini juga dilengkapi dengan teknologi Generative AI Chatbot dan Forecasting untuk mendukung pengelolaan informasi usaha, analisis data penjualan, forecasting penjualan, serta penyediaan rekomendasi kebutuhan stok bahan baku.

### Permasalahan yang Dihadapi

Proses pencatatan stok bahan baku di Kane Dimsum sebelumnya masih dilakukan secara manual menggunakan media kertas. Cara tersebut berisiko menimbulkan kesalahan pencatatan dan ketidaksesuaian antara jumlah stok fisik dengan catatan persediaan.

Selain itu, pencatatan dan pemantauan stok yang belum terstruktur menyulitkan pengguna dalam mengetahui kondisi persediaan secara berkala, khususnya ketika terdapat bahan baku yang mulai menipis. Akibatnya, kebutuhan bahan baku berpotensi tidak terpenuhi tepat waktu dan dapat menghambat kelancaran proses produksi.

## Dataset
Proyek ini menggunakan dataset penjualan Kane Dimsum yang diperoleh secara langsung dari pihak UMKM melalui hasil ekspor (export) sistem kasir atau Point of Sale (POS) yang digunakan dalam kegiatan operasional sehari-hari.

Dataset yang digunakan merupakan data transaksi penjualan asli Kane Dimsum Cabang Renon, Denpasar, Bali, dengan periode Januari hingga Oktober 2026. Data mencakup informasi transaksi dan detail barang yang terjual, seperti nama produk, jumlah pembelian, harga, diskon, subtotal, serta waktu transaksi.

Dataset tersebut digunakan sebagai sumber data utama dalam proses pengolahan dan analisis data, termasuk untuk memahami pola penjualan, mengidentifikasi produk yang diminati, serta mengembangkan model forecasting penjualan.

Dataset terdiri dari beberapa file Excel berdasarkan periode bulanan. Setiap file memiliki dua *sheet* utama:
- **Transaksi:** Berisi informasi umum setiap transaksi, seperti tanggal transaksi, waktu transaksi, informasi pembeli, biaya tambahan, diskon, pajak, dan total pembayaran.
- **Detail Transaksi:** Berisi rincian barang yang terjual dalam setiap transaksi, seperti nama barang, kuantitas, satuan, harga, diskon, dan subtotal.

**Informasi Dataset:**
| Keterangan | Deskripsi |
|---|---|
| Nama Dataset | Dataset Penjualan Kane Dimsum |
| Sumber Data | Sistem POS Kane Dimsum |
| Cabang | Renon, Denpasar, Bali |
| Periode | Januari–Oktober 2026 |
| Format | Excel (.xlsx) |
| Jumlah File | 10 file (Januari–Oktober 2026) |
| Status Data | Data asli UMKM |
| Kondisi Awal | Data mentah (*raw data*) |

Data yang diperoleh masih berupa data mentah (*raw data*) sehingga perlu melalui tahapan *data wrangling* sebelum digunakan. Tahapan tersebut meliputi pemeriksaan kualitas data, pembersihan data (*data cleaning*), penanganan nilai kosong, penyesuaian format atribut, dan transformasi data sesuai kebutuhan.

Hasil pengolahan dataset digunakan untuk beberapa kebutuhan dalam proyek, antara lain:
- **Data Science:** Analisis performa dan pola penjualan, visualisasi indikator bisnis, serta pengembangan model *forecasting* penjualan per produk menggunakan Random Forest.
- **Generative AI:** Pengembangan model *forecasting* penjualan menggunakan SARIMA serta pemanfaatan informasi penjualan untuk mendukung fitur AI sesuai kebutuhan sistem.

Dataset merupakan data internal milik Kane Dimsum yang diperoleh untuk keperluan proyek ASAH 2026. Data digunakan dalam lingkup pengembangan dan analisis proyek serta tidak diperuntukkan untuk didistribusikan atau digunakan di luar kepentingan tersebut tanpa izin dari pihak Kane Dimsum.

Link Drive Dataset: https://drive.google.com/drive/folders/1LhRJtECOqQUg1cuJSmK-3jVAH92jEQOW?hl=ID

## Fitur Utama
### Fullstack

- **Login dan Logout:** Mengelola autentikasi pengguna untuk mengakses aplikasi.
- **Dashboard Bahan Baku:** Menampilkan ringkasan kondisi persediaan bahan baku.
- **Manajemen Data Bahan Baku:** Mengelola informasi bahan baku, seperti nama, kategori, satuan, dan batas minimum stok.
- **Pencatatan Stok Masuk dan Keluar:** Mencatat setiap penambahan dan pengeluaran bahan baku untuk memperbarui jumlah persediaan.
- **Stok Opname:** Membandingkan jumlah stok berdasarkan sistem dengan jumlah stok fisik dan mencatat selisihnya.
- **Riwayat Pergerakan Stok:** Menampilkan riwayat transaksi stok masuk, stok keluar, dan penyesuaian.
- **Notifikasi Stok Menipis:** Memberikan informasi ketika jumlah persediaan bahan baku mencapai atau berada di bawah batas minimum.
- **Laporan Stok:** Menyediakan informasi dan rekapitulasi persediaan bahan baku.

### Generative AI

- **Chatbot AI:** Membantu pengguna memperoleh informasi seputar Kane Dimsum melalui interaksi menggunakan bahasa alami.
- **Retrieval-Augmented Generation (RAG):** Mengambil informasi dari sumber data Kane Dimsum sebagai konteks untuk menghasilkan jawaban yang relevan.
- **Klasifikasi Intent:** Mengidentifikasi maksud pertanyaan pengguna dan mengarahkannya ke alur penanganan yang sesuai.
- **Forecasting Penjualan (SARIMA):** Menghasilkan prediksi jumlah penjualan untuk 14 hari ke depan menggunakan model SARIMA.

### Data Science

- **Dashboard Analisis Penjualan:** Menampilkan visualisasi dan indikator bisnis untuk membantu memahami kondisi penjualan Kane Dimsum.
- **Analisis Data Penjualan:** Mengolah data transaksi untuk mengidentifikasi pola penjualan, performa produk, dan informasi yang relevan bagi bisnis.
- **Forecasting Penjualan (Random Forest):** Memprediksi jumlah penjualan setiap produk untuk periode November 2026 hingga Januari 2027 menggunakan Random Forest Regressor.
- **Analisis dan Rekomendasi Kebutuhan Stok:** Menghasilkan informasi dan rekomendasi kebutuhan bahan baku berdasarkan hasil analisis data penjualan.

## Teknologi yang Digunakan
| Tim | Komponen | Teknologi | Kegunaan |
|---|---|---|---|
| Fullstack | Frontend | React.js | Membangun antarmuka aplikasi web. |
| Fullstack | Frontend | Vite | Menjalankan development server dan proses build. |
| Fullstack | Frontend | Tailwind CSS | Mengatur styling dan tata letak antarmuka. |
| Fullstack | Frontend | Axios | Menghubungkan frontend dengan backend melalui HTTP request. |
| Fullstack | Frontend | Recharts | Menampilkan grafik prediksi penjualan. |
| Fullstack | Frontend | jsPDF & xlsx-js-style | Mengekspor laporan stok ke PDF dan Excel. |
| Fullstack | Backend | Node.js | Menjalankan lingkungan backend JavaScript. |
| Fullstack | Backend | Express.js | Membangun REST API untuk komunikasi frontend dan backend. |
| Fullstack | Backend | JWT, bcrypt, Helmet, Joi | Autentikasi, hashing password, pengamanan HTTP header, dan validasi input. |
| Fullstack | Database | MySQL | Menyimpan data pengguna, bahan baku, batch stok, transaksi stok, dan stok opname. |
| Fullstack | Version Control | Git & GitHub | Mengelola versi kode dan kolaborasi pengembangan. |
| Generative AI | Programming | Python | Mengembangkan layanan dan model AI. |
| Generative AI | Framework | FastAPI | Menyediakan REST API untuk layanan AI. |
| Generative AI | Forecasting | SARIMA (Statsmodels) | Memprediksi penjualan berdasarkan data historis. |
| Generative AI | Forecasting | Prophet | Model pembanding dalam evaluasi forecasting. |
| Generative AI | Intent Classification | Scikit-learn (TF-IDF + Linear SVM) | Mengklasifikasikan maksud pertanyaan pengguna sebelum diproses chatbot. |
| Generative AI | Embedding | Sentence Transformers (multilingual-e5-small) | Mengubah teks menjadi representasi vektor. |
| Generative AI | Vector Storage | ChromaDB | Menyimpan embedding untuk pencarian informasi. |
| Generative AI | Language Model | Google Gemini dan OpenAI | Menghasilkan jawaban chatbot berdasarkan konteks. |
| Generative AI | Architecture | Retrieval-Augmented Generation (RAG) | Mengambil informasi sebagai konteks jawaban chatbot. |
| Data Science | Programming | Python | Bahasa pemrograman untuk pengolahan dan analisis data. |
| Data Science | Data Wrangling | Pandas | Membersihkan, mengolah, dan memanipulasi dataset. |
| Data Science | Data Processing | NumPy | Mendukung operasi numerik dan perhitungan data. |
| Data Science | Data Visualization | Matplotlib & Seaborn | Membuat visualisasi untuk analisis eksploratif. |
| Data Science | Exploratory Data Analysis | Pandas | Mengeksplorasi karakteristik dan pola dalam dataset. |
| Data Science | Feature Engineering | Pandas & NumPy | Membuat dan mentransformasikan fitur untuk kebutuhan model. |
| Data Science | Machine Learning | Scikit-learn | Membangun dan mengevaluasi model Random Forest Regressor. |
| Data Science | Model Serialization | Joblib | Menyimpan dan memuat model Machine Learning. |
| Data Science | Dashboard | React.js, Recharts, Express.js, dan Axios | Menampilkan visualisasi, indikator bisnis, dan hasil forecasting melalui aplikasi web. |
| Data Science | Development Environment | Google Colab | Menjalankan notebook pengolahan data, analisis, dan pengembangan model. |

# LANJUTKAN PENJELASAN

