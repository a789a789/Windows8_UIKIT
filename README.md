Windows 8 & 8.1 Modern UI 元件庫 & Power View BI 套件 (Windows8_UIKIT) — 完整使用者指南 (User Guide)
​歡迎閱讀 Windows8_UIKIT 的官方完整使用者指南。本專案是一套純原生、零外部依賴的 Windows 8 / 8.1 Modern (Metro) UI 設計系統與商業智慧（BI）分析圖表套件。它不僅完整還原了 Microsoft Modern UI 的扁平銳利美學、四向螢幕邊緣手勢與動態磚（Live Tiles）3D 透視互動，更內建專為企業戰情室打造的 Power View BI 交互式圖表套件。
​📑 目錄 (Table of Contents)
​專案網址與線上資源
​快速開始：三種導入方式
​2.1 方式 A：透過 jsDelivr CDN 直接引入（最推薦）
​2.2 方式 B：從展示網頁一鍵匯出 SDK 檔案
​2.3 方式 C：匯出至 FreeCodePen / CodePen 線上測試
​設計系統基礎：CSS 變數、主題色盤與深淺色模式
​向量 SVG 圖示系統使用教學 (data-ico)
​Power View BI 商業智慧分析套件完整教學
​5.1 BI 戰情室儀表板 HTML 結構
​5.2 串接真實後端 API 數據 (BI_DATA)
​5.3 Cross-Highlighting 交互變暗對照原理
​八大分類核心元件實戰手冊（附完整 HTML 範例）
​6.1 開始畫面磁貼與動態磚 (w8-tiles / w8-live)
​6.2 四向邊緣系統列 (NavBar / AppBar / Switcher / Charms)
​6.3 Modern 行事曆與語意縮放月曆 (w8-cal)
​6.4 Win8.1 系統音量面板與滑桿 (w81-vol-box)
​6.5 跨裝置互動模擬器（Windows Phone / Surface RT / Win8）
​JavaScript SDK 全域 API 完整參考 (window.Win8UI)
​內建快捷鍵與螢幕熱點（Hot Corners）操作指南
​常見問題與疑難排解 (FAQ)
​1. 專案網址與線上資源
​GitHub 儲存庫首頁：https://github.com/a789a789/Windows8_UIKIT
​GitHub Pages 線上元件庫展示站：https://a789a789.github.io/Windows8_UIKIT/
​jsDelivr 樣式表 CDN：https://cdn.jsdelivr.net/gh/a789a789/Windows8_UIKIT@main/win8-ui.css
​jsDelivr 互動引擎 CDN：https://cdn.jsdelivr.net/gh/a789a789/Windows8_UIKIT@main/win8-ui.js
​2. 快速開始：三種導入方式
​2.1 方式 A：透過 jsDelivr CDN 直接引入（最推薦）
​如果你正在開發企業內部 BI 戰情室、後台管理系統，或使用 Power BI / Grafana 的自訂 HTML 區塊，完全不需要下載任何檔案，只要在你的網頁 <head> 中加入以下兩行即可：
