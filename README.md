# 🌐 DatHex V2 - Web Based Windows Application & System Manager

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express)
![Socket.io](https://img.shields.io/badge/Socket.io-4-010101?logo=socketdotio)
![License](https://img.shields.io/badge/License-MIT-green)

**DatHex V2**, Windows sisteminizde kurulu olan yazılımları web tabanlı modern bir arayüzden yönetmenizi sağlayan yeni nesil bir sistem yönetim paneli ve uygulama mağazasıdır. **React 19**, **Vite**, **Express** ve **Socket.io** altyapısıyla canlı terminal çıktısı, anlık güncelleme takibi ve sistem yedekleme özellikleri sunar.

---

## ✨ Özellikler

- 🖥️ **Web Tabanlı Kontrol Paneli:** Sistem yönetimi için şık, hızlı ve responsive arayüz (Framer Motion animasyonları ile).
- 🔄 **Canlı Terminal & Log Takibi:** Socket.io entegrasyonu ile `winget` işlemlerini anlık olarak web ekranında izleme.
- 📦 **Uygulama Mağazası (Store Tab):** Yeni uygulamaları keşfetme ve tek tıkla kurma.
- 📋 **Yüklü Yazılımlar (Installed Tab):** Sisteminizdeki tüm programları listeleme ve kaldırma.
- 🚀 **Güncellemeler (Upgrades Tab):** Güncellenebilir uygulamaları tespit edip tek tıkla yenileme.
- 💾 **Sistem Yedekleme (Backup Tab):** Yapılandırmaları ve yedekleri yönetme.
- 🔔 **Masaüstü Bildirimleri:** `node-notifier` ile işlemler tamamlandığında Windows bildirimi alma.

---

## 🚀 Kolay Kurulum

### Ön koşullar

- **Windows 10 veya Windows 11**
- **Node.js 22.13 veya üzeri (22.x) ya da 24 ve üzeri** ve npm: [Node.js İndir](https://nodejs.org/)
- **Git**: [Git İndir](https://git-scm.com/)
- **Winget (Windows Paket Yöneticisi)**: Uygulama yönetimi ve güncelleme özellikleri için gereklidir. Windows'ta yoksa Microsoft Store'dan **App Installer**'ı yükleyin.

PowerShell veya CMD'de `node --version`, `npm --version`, `git --version` ve `winget --version` komutlarıyla kurulumları kontrol edin.

### 1. Depoyu indirin

```powershell
git clone https://github.com/an1lbayram/DatHex-V2.git
cd DatHex-V2
```

### 2. Bağımlılıkları yükleyin

Sunucu ve istemci klasörlerinde ayrı ayrı `npm install` çalıştırın:

```powershell
cd server
npm install
cd ..\client
npm install
```

### 3. Uygulamayı geliştirme modunda çalıştırın

İki ayrı terminal açın. İlk terminalde sunucuyu başlatın:

```powershell
cd DatHex-V2\server
node index.js
```

İkinci terminalde istemciyi başlatın:

```powershell
cd DatHex-V2\client
npm run dev
```

Vite'ın gösterdiği yerel adresi tarayıcıda açın. Sunucu `http://localhost:3001` adresinde çalışır.

### Derleme ve test komutları

İstemci klasöründe (`cd DatHex-V2\client`) kullanılabilir:

```powershell
npm run build
npm run test
```

Sunucu testlerini çalıştırmak için sunucu klasöründe (`cd DatHex-V2\server`) şu komutu kullanın:

```powershell
npm run test
```

`dev` ve `build` scriptleri istemci `package.json`'ında tanımlıdır; sunucu `package.json`'ında `dev`/`build` scripti yoktur. Bu nedenle sunucu doğrudan `node index.js` ile başlatılır.

---

## 📂 Proje Yapısı

```text
DatHex-V2/
├── DatHex.bat                # Windows başlatma scripti
├── server/                   # Express + Socket.io backend (Winget entegrasyonu)
│   ├── index.js              # Ana sunucu dosyası
│   └── package.json          # Sunucu bağımlılıkları
└── client/                   # React 19 + Vite frontend
    ├── src/                  # React bileşenleri (Store, Upgrades, Backup, Terminal)
    ├── vite.config.js        # Vite konfigürasyonu
    └── package.json          # İstemci bağımlılıkları
```

---

## 📄 Lisans

Bu proje [MIT Lisansı](LICENSE) ile lisanslanmıştır.

**Geliştirici:** [Anıl Bayram](https://an1lbayram.vercel.app/) | [GitHub](https://github.com/an1lbayram)
