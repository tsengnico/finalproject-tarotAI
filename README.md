# 迴光之境 AI 塔羅（Interactive AI Tarot）

一個結合**互動式抽牌儀式**、**78 張偉特塔羅知識庫**與**角色化 AI 情境解牌**的靜態網頁應用程式。使用者可以依問題類型選擇牌陣、親手從 78 張扇形牌陣中挑牌翻開，並由不同性格的占卜師進行自然敘事解讀、補抽建議牌與連續追問。

- **線上體驗**：[https://tsengnico.github.io/finalproject-tarotAI/](https://tsengnico.github.io/finalproject-tarotAI/)
- **技術架構**：HTML / Tailwind CSS / Vanilla JS（GitHub Pages） + Cloudflare Workers（API 代理） + Groq API（`openai/gpt-oss-120b`）

## 主要功能

- **三位專屬占卜師角色**
  - **溫柔療癒系 · 希雅**：著重共感陪伴與情緒覺察
  - **犀利直球系 · 凱爾**：破除盲點、直指核心與現實分析
  - **神秘古典系 · 奧菲**：側重符號象徵、元素對應與寓言感
- **問題分析與牌陣推薦**：依提問關鍵字動態反問背景，並自動推薦最適合的牌陣（聖三角、身心靈、關係發展、二選一）。
- **78 張互動抽牌與 3D 翻牌**：洗牌動畫 → 完整 78 張弧形展牌挑選 → 3D 翻牌揭曉，並支援破圖備援卡面。
- **看圖解牌與補抽建議牌**：結合 `tarot-data.json` 知識庫與正逆位視覺元素進行自然敘事解讀；解牌頁內建 **`+ 補抽建議牌`**（最多 3 張），自動排除已抽牌並同步帶入對話脈絡。
- **連續追問與 Markdown 渲染**：支援針對牌面細節與現實狀況無限次追問，內建輕量 `formatMarkdown` 轉譯粗體、標題、清單與分隔線。

## 專案結構

```text
├── index.html          # 前端介面、抽牌互動邏輯與 AI 對話流程
├── tarot-data.json     # 78 張塔羅牌知識庫（名稱、圖片路徑、視覺元素、正逆位牌義）
├── worker.js           # Cloudflare Worker 代理程式碼（轉發請求至 Groq API，避免金鑰外洩）
├── cards/              # 78 張塔羅牌圖檔
└── README.md           # 專案說明與授權資訊
```

## 部署方式

1. **前端（GitHub Pages）**
   - 直接推送至 GitHub 儲存庫並啟用 GitHub Pages 即可。
   - 若要更換後端，請修改 `index.html` 中的 `WORKER_API_URL`。
2. **後端代理（Cloudflare Workers）**
   - 將 `worker.js` 部署至 Cloudflare Workers。
   - 在 Worker 的 **Settings → Variables and Secrets** 新增密鑰 `GROQ_API_KEY`。
   - 目前使用的模型為 `openai/gpt-oss-120b`，建議將 `max_tokens` 設為 `3072`～`4096` 以避免長文或推理過程截斷。

## 授權與免責聲明

- **塔羅牌原畫**：`cards/` 目錄中的 78 張圖片為 1909 年倫敦 William Rider & Son 出版之經典 **Rider-Waite-Smith（偉特）塔羅牌**原版掃描圖（由 Pamela Colman Smith 依 A. E. Waite 指示繪製，非 1971 年 U.S. Games Systems 重新上色版）。該原始插畫已進入**公有領域（Public Domain）**（1909 年出版於美國屬公有領域；Pamela Colman Smith 於 1951 年逝世，自 2022 年 1 月 1 日起於英國與歐盟屬公有領域）。
- **圖檔與處理來源**：原掃描檔由 Holly Voley 於 2008 年上傳至 Wikimedia Commons，黑色邊框由 Taro's Tarot 添加；圖檔取自 [TaroSchenker/tarot-card-data](https://github.com/TaroSchenker/tarot-card-data/tree/main/images)，致謝標註為 `Card images via Taro's Tarot ([https://tarostarot.com/tarot-card-data](https://tarostarot.com/tarot-card-data))`。
- **商標聲明**：`Rider-Waite` 為 U.S. Games Systems, Inc. 之註冊商標，本專案僅用於標示掃描牌組之來源。
- **程式碼授權**：本專案程式碼僅供課程專題與個人展示使用，未經授權請勿轉載或商用。
- **免責聲明**：本專案之 AI 解牌內容僅供娛樂、自我反思與情緒覺察參考，不構成任何醫療、心理諮商、法律或財務建議。
````[cite: 12]
