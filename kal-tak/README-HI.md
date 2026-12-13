# Kal Tak News Website

यह Next.js + TypeScript का शुरुआती bilingual (Hindi/English) news homepage प्रोजेक्ट है।

## जरूरी चीजें
- Windows 10/11
- Node.js LTS (https://nodejs.org/)
- VS Code

## Windows पर चलाने का तरीका

1. ZIP को Extract करें।
2. VS Code में Extract किया हुआ `kal-tak` folder खोलें।
3. VS Code में Terminal → New Terminal खोलें।
4. ये commands चलाएं:

```powershell
npm install
npm run dev
```

5. Browser में खोलें: http://localhost:3000

## जरूरी जानकारी
- इस version में demo/sample news articles हैं।
- यह अभी live news feed/API से जुड़ा नहीं है।
- अभी admin login, PostgreSQL database और article publishing backend शामिल नहीं हैं।
- Images external Unsplash URLs से लोड होती हैं; public launch से पहले अपनी licensed images लगाएं।
- `src/app/page.tsx` homepage का code है।
- `src/app/globals.css` design/styling है।
- `src/app/layout.tsx` website title और metadata है।

## अगर `npm` command नहीं चलती
Node.js LTS को https://nodejs.org/ से install करें। Installation के बाद VS Code पूरी तरह बंद करके फिर खोलें और terminal में `node -v` तथा `npm -v` चलाएं।
