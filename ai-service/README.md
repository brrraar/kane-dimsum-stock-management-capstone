## Model Machine Learning

**Forecasting Jumlah Penjualan Produk 14 Hari Kedepan (SARIMA)**
- Download: https://drive.google.com/file/d/1XrVTnVoNjRQAuqKzlKTuDkxXu6d6fKRn/view?usp=sharing

**Forecasting Penjualan per Produk, November 2026 - Januari 2027 (Random Forest)**
- Download: https://drive.google.com/file/d/1FHqgZAshGBvc5hXU_rKjI3gVXyxwSOcY/view?usp=sharing

### Persiapan

    python -m venv .venv
    .venv\Scripts\activate          # Windows
    source .venv/bin/activate       # Mac/Linux
    pip install -r requirements.txt

### Load Model
#### 1. Forecasting Jumlah Penjualan Produk 14 Hari Kedepan (SARIMA)

```python
import gdown
import joblib

FILE = "GenAI_forecast_model_SARIMA.pkl"

gdown.download(id="1XrVTnVoNjRQAuqKzlKTuDkxXu6d6fKRn", output=FILE, quiet=False)

model = joblib.load(FILE)
print("Model berhasil di-load!")
print(model.forecast(14).round())   # prediksi 14 hari ke depan
```

#### 2. Forecasting Penjualan per Produk 3 Bulan Kedepan Periode November 2026 - Januari 2027 (Random Forest Regressor)

`RandomForestRegressor(n_estimators=50, random_state=42)`. Fitur inputnya:

| Fitur | Arti |
|-------|------|
| `Lag_1` | Penjualan 1 hari sebelumnya |
| `Lag_2` | Penjualan 2 hari sebelumnya |
| `Lag_3` | Penjualan 3 hari sebelumnya |
| `MA_3` | Rata-rata penjualan 3 hari terakhir |

```python
import gdown
import joblib

FILE = "DS_forecast_model_random_forest.pkl"

gdown.download(id="1FHqgZAshGBvc5hXU_rKjI3gVXyxwSOcY", output=FILE, quiet=False)

model = joblib.load(FILE)
print(model)   # RandomForestRegressor(n_estimators=50, random_state=42)

# urutan input: Lag_1, Lag_2, Lag_3, MA_3
hasil = model.predict([[10, 12, 8, 10]])
print("Hasil Prediksi:", hasil[0])   
```

# LANJUTKAN PENJELASAN
