# RFM Segmentasyon Paneli

Next.js, TypeScript ve Tailwind CSS ile geliştirilmiş RFM müşteri segmentasyon arayüzü.

## 📋 Proje Hakkında

Bu proje, müşterileri RFM (Recency, Frequency, Monetary) metriklerine göre 5x5 grid'de görselleştiren interaktif bir web uygulamasıdır. Kullanıcılar müşterileri filtreleyebilir, seçebilir ve API'ye gönderebilir.

## 🚀 Kurulum ve Çalıştırma

# Bağımlılıkları yükle

npm install

# Geliştirme sunucusunu başlat

npm run dev

````

Tarayıcıda http://localhost:3000 adresini açın.

## 📊 Özellikler

- **5x5 RFM Grid**: Müşteriler frequency ve monetary skorlarına göre grid'de yerleştirilir
- **Filtreleme**: Recency, Frequency ve Monetary değerlerine göre filtreleme
- **Seçim**: Filtreye uyan müşterileri seçme ve API'ye gönderme
- **Responsive**: Desktop ve mobil cihazlarda çalışır

## 📁 Veri Yapısı

`public/data.json` dosyası 100 müşteri içerir:

```json
{
  "id": 1,
  "recency": 45,
  "frequency": 12,
  "monetary": 2500
}
````

RFM skorları (`frequency_score`, `monetary_score`) uygulama tarafından yüzdelik dilimlerine göre otomatik hesaplanır (1-5 arası).

## 🎯 Kullanım

1. **Filtre Uygula**: İstediğiniz kriterlere göre müşterileri filtreleyin
2. **Müşteri Seç**: Yeşil halkalı (filtreye uygun) müşterilere tıklayın
3. **Gönder**: "Seçili ID'leri Gönder" butonuyla API'ye gönderin

## 🛠 Teknolojiler

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS

## 📡 API

**POST** `/api/selected-ids`

```json
// İstek
{
  "ids": [1, 15, 42]
}

// Yanıt
{
  "success": true,
  "receivedIds": [1, 15, 42]
}
```

## 📂 Proje Yapısı

```
rfm-segmentasyonn/
├── app/
│   ├── api/selected-ids/route.ts    # API endpoint
│   └── page.tsx                     # Ana sayfa
├── components/
│   ├── FilterInput.tsx              # Filtre Input
│   ├── FilterPanel.tsx              # Filtreler
│   ├── Grid.tsx                     # 5x5 grid
│   ├── GridCell.tsx                 # Grid hücreleri
│   └── SubmitButton.tsx             # Gönderim butonu
├── lib/
│   ├── types.ts                     # TypeScript tipleri
│   └── rfmScoring.ts                # Skorlama algoritması
├── public/
│   └── data.json                    # Müşteri verisi

```

## Demo

- https://rfm-segmentasyon.vercel.app/

