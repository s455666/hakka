# HakkaFlow 客語微學

為都會上班族設計的客語中級認證微學習 Web App。提供情境對話練習、SRS 閃卡、Listen & Repeat 聽力牆，以及四縣腔／海陸腔切換。

## 功能

- 以 FastAPI 提供卡片、學習進度與對話建議 API，並託管 Vite 建置後的前端。
- SQLite 開箱即用；設定 `DATABASE_URL` 即可使用 Render PostgreSQL。
- Web Speech API 語音合成與瀏覽器語音辨識（是否可用依瀏覽器和裝置而異）。
- 前端在 API 無法連線時仍可使用內建詞庫與互動。

## 本機啟動

需求：Python 3.11+、Node.js 20+。

```bash
python -m venv .venv
# Windows PowerShell
.venv\Scripts\Activate.ps1
# macOS / Linux: source .venv/bin/activate
pip install -r requirements.txt
npm install --prefix frontend
npm run dev --prefix frontend
```

Vite 開發伺服器會將 `/api` 代理至 `http://localhost:8000`。另開終端機啟動 API：

```bash
uvicorn backend.main:app --reload --port 8000
```

前端：`http://localhost:5173`；API 文件：`http://localhost:8000/docs`。

若要以單一服務檢查正式部署模式：

```bash
npm run build --prefix frontend
uvicorn backend.main:app --port 8000
```

開啟 `http://localhost:8000`。

## Render 部署

1. 將專案推送至 GitHub。
2. 在 Render 選擇 **New + → Blueprint**，連結儲存庫並套用 `render.yaml`。
3. Blueprint 會以 `Dockerfile` 建置單一 Web Service，並建立 PostgreSQL 資料庫及注入 `DATABASE_URL`。部署完成後使用 Render 提供的網址。

`Dockerfile` 會先以 Node 20 建置 Vite 前端，再安裝 Python API 相依套件；容器啟動時讀取 Render 提供的 `PORT`。

## 專案結構

```text
.
├── backend/
│   └── main.py
├── Dockerfile
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── index.css
│       └── main.jsx
├── .gitignore
├── render.yaml
└── requirements.txt
```

## 資料與語音說明

內建詞彙和例句是示範學習資料，拼音採常見客語拼音標示，正式教學或考試使用前建議由客語教師校訂。語音播放使用瀏覽器 `speechSynthesis`，支援程度取決於裝置安裝的語音；語音輸入使用瀏覽器 `SpeechRecognition`/`webkitSpeechRecognition`，部分瀏覽器會要求 HTTPS 和麥克風權限。此範例不會把錄音上傳到伺服器。

## 環境變數

- `DATABASE_URL`：可選；未設定時使用 `./hakkaflow.db`。Render Blueprint 會連至 PostgreSQL。
- `PORT`：服務連接埠；Render 自動提供。

