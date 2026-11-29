# Windows 8 & 8.1 Modern UI 元件庫 & Power View BI 套件 (`Windows8_UIKIT`) — 完整使用者指南 (User Guide)

[![GitHub Repo](https://img.shields.io/badge/GitHub-a789a789%2FWindows8__UIKIT-181717.svg?logo=github)](https://github.com/a789a789/Windows8_UIKIT)
[![Live Demo](https://img.shields.io/badge/GitHub%20Pages-Live%20Demo-2d89ef.svg)](https://a789a789.github.io/Windows8_UIKIT/)
[![CDN](https://img.shields.io/badge/jsDelivr-CDN%20Ready-00a300.svg)](https://cdn.jsdelivr.net/gh/a789a789/Windows8_UIKIT@main/)
[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](https://www.apache.org/licenses/LICENSE-2.0)
[![Zero Dependency](https://img.shields.io/badge/Dependencies-0%20(Pure%20HTML%2FCSS%2FJS)-da532c.svg)](#)

歡迎閱讀 **`Windows8_UIKIT`** 的官方完整使用者指南。本專案是一套純原生、零外部依賴的 **Windows 8 / 8.1 Modern (Metro) UI 設計系統與商業智慧（BI）分析圖表套件**。它不僅完整還原了 Microsoft Modern UI 的扁平銳利美學、四向螢幕邊緣手勢與動態磚（Live Tiles）3D 透視互動，更內建專為企業戰情室打造的 **Power View BI 交互式圖表套件**。

---

## 📑 目錄 (Table of Contents)

1. [專案網址與線上資源](#1-專案網址與線上資源)
2. [快速開始：三種導入方式](#2-快速開始三種導入方式)
   - [2.1 方式 A：透過 jsDelivr CDN 直接引入（最推薦）](#21-方式-a透過-jsdelivr-cdn-直接引入最推薦)
   - [2.2 方式 B：從展示網頁一鍵匯出 SDK 檔案](#22-方式-b從展示網頁一鍵匯出-sdk-檔案)
   - [2.3 方式 C：匯出至 FreeCodePen / CodePen 線上測試](#23-方式-c匯出至-freecodepen--codepen-線上測試)
3. [設計系統基礎：CSS 變數、主題色盤與深淺色模式](#3-設計系統基礎css-變數主題色盤與深淺色模式)
4. [向量 SVG 圖示系統使用教學 (`data-ico`)](#4-向量-svg-圖示系統使用教學-data-ico)
5. [Power View BI 商業智慧分析套件完整教學](#5-power-view-bi-商業智慧分析套件完整教學)
   - [5.1 BI 戰情室儀表板 HTML 結構](#51-bi-戰情室儀表板-html-結構)
   - [5.2 串接真實後端 API 數據 (`BI_DATA`)](#52-串接真實後端-api-數據-bi_data)
   - [5.3 Cross-Highlighting 交互變暗對照原理](#53-cross-highlighting-交互變暗對照原理)
6. [八大分類核心元件實戰手冊（附完整 HTML 範例）](#6-八大分類核心元件實戰手冊附完整-html-範例)
   - [6.1 開始畫面磁貼與動態磚 (`w8-tiles` / `w8-live`)](#61-開始畫面磁貼與動態磚-w8-tiles--w8-live)
   - [6.2 四向邊緣系統列 (`NavBar` / `AppBar` / `Switcher` / `Charms`)](#62-四向邊緣系統列-navbar--appbar--switcher--charms)
   - [6.3 Modern 行事曆與語意縮放月曆 (`w8-cal`)](#63-modern-行事曆與語意縮放月曆-w8-cal)
   - [6.4 Win8.1 系統音量面板與滑桿 (`w81-vol-box`)](#64-win81-系統音量面板與滑桿-w81-vol-box)
   - [6.5 跨裝置互動模擬器（Windows Phone / Surface RT / Win8）](#65-跨裝置互動模擬器windows-phone--surface-rt--win8)
7. [JavaScript SDK 全域 API 完整參考 (`window.Win8UI`)](#7-javascript-sdk-全域-api-完整參考-windowwin8ui)
8. [內建快捷鍵與螢幕熱點（Hot Corners）操作指南](#8-內建快捷鍵與螢幕熱點hot-corners操作指南)
9. [常見問題與疑難排解 (FAQ)](#9-常見問題與疑難排解-faq)

---

## 1. 專案網址與線上資源

- **GitHub 儲存庫首頁**：[https://github.com/a789a789/Windows8_UIKIT](https://github.com/a789a789/Windows8_UIKIT)
- **GitHub Pages 線上元件庫展示站**：[https://a789a789.github.io/Windows8_UIKIT/](https://a789a789.github.io/Windows8_UIKIT/)
- **jsDelivr 樣式表 CDN**：`https://cdn.jsdelivr.net/gh/a789a789/Windows8_UIKIT@main/win8-ui.css`
- **jsDelivr 互動引擎 CDN**：`https://cdn.jsdelivr.net/gh/a789a789/Windows8_UIKIT@main/win8-ui.js`

---

## 2. 快速開始：三種導入方式

### 2.1 方式 A：透過 jsDelivr CDN 直接引入（最推薦）

如果你正在開發企業內部 BI 戰情室、後台管理系統，或使用 Power BI / Grafana 的自訂 HTML 區塊，**完全不需要下載任何檔案**，只要在你的網頁 `<head>` 中加入以下兩行即可：

```html
<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>我的 Windows 8.1 應用程式</title>

  <!-- 1. 引入 Win8 Modern UI 核心樣式表 -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/a789a789/Windows8_UIKIT@main/win8-ui.css">

  <!-- 2. 引入 Win8 Modern UI 互動引擎與 SVG 圖示庫 -->
  <script src="https://cdn.jsdelivr.net/gh/a789a789/Windows8_UIKIT@main/win8-ui.js" defer></script>
</head>
<body style="background:var(--w8-bg);color:var(--w8-fg);font-family:var(--w8-font);padding:24px;">

  <h1 class="w8-h1">營運戰情總覽</h1>
  <p class="w8-p">引入完成！所有元件與 SVG 圖示皆會自動初始化。</p>

  <div style="margin-top:16px;display:flex;gap:10px;">
    <button class="w8-btn w8-primary" onclick="Win8UI.pushToast('系統訊息','已成功載入 Windows 8 UI 套件！')">
      <i data-ico="win"></i> 測試系統通知
    </button>
  </div>

</body>
</html>
```

> **版本鎖定建議**：當你在 GitHub 發布正式 Release（例如 `v1.0.0`）後，建議將 CDN 網址中的 `@main` 改為 `@v1.0.0`，以確保線上系統穩定不受後續改版影響。

---

### 2.2 方式 B：從展示網頁一鍵匯出 SDK 檔案

如果你需要在**完全離線的內網環境**部署本元件庫：
1. 開啟元件庫展示網頁（`Win8 UI 元件庫.html` 或線上 GitHub Pages）。
2. 點擊右上角工具列的藍色按鈕 **「匯出 SDK (.css + .js)」**。
3. 瀏覽器會自動下載兩個純淨檔案：
   - `win8-ui.css`（包含全部 13 個模組的樣式與變數）
   - `win8-ui.js`（包含全部 SVG 向量圖示、動畫引擎與 `window.Win8UI` 初始化器）
4. 將這兩個檔案放入你的專案目錄，以相對路徑 `<link rel="stylesheet" href="./win8-ui.css">` 與 `<script src="./win8-ui.js" defer></script>` 引入即可。

---

### 2.3 方式 C：匯出至 FreeCodePen / CodePen 線上測試

1. 點擊網頁右上角工具列或右下角工作列的 **「FreeCodePen 匯出」** 按鈕。
2. 系統會彈出三欄分割程式碼視窗，自動將整頁拆解為：
   - **1. HTML 區塊**（純淨 DOM 結構，已自動移除 `<script>` 標籤）
   - **2. CSS 區塊**（完整設計系統與版面樣式）
   - **3. JS 區塊**（完整資料陣列與互動執行時期邏輯）
3. 點擊右上角 **「開啟 CodePen 新畫布 ↗」**，分別複製貼入對應的三個編輯框即可立即預覽與修改。

---

## 3. 設計系統基礎：CSS 變數、主題色盤與深淺色模式

Windows 8 / 8.1 的核心精神在於**高對比純色塊**、**銳利零圓角邊框**與 **`Segoe UI Light` 細字體層級**。所有視覺外觀皆透過 `:root` CSS Custom Properties 控制：

### 3.1 核心 CSS 變數一覽表

| CSS 變數名稱 | 淺色模式預設值 | 深色模式預設值 | 用途說明 |
| :--- | :--- | :--- | :--- |
| `--w8-accent` | `#2d89ef` | `#2d89ef` | 全站主題輔色（影響按鈕、進度條、選取框、磁貼預設色） |
| `--w8-bg` | `#f3f3f3` | `#141414` | 頁面主背景色 |
| `--w8-surface` | `#ffffff` | `#1f1f1f` | 卡片、視窗與輸入框表面底色 |
| `--w8-fg` | `#111111` | `#ffffff` | 主要文字與高對比圖示前景色 |
| `--w8-mute` | `#666666` | `#a6a6a6` | 次要說明文字與表格標頭色 |
| `--w8-line` | `#d2d2d2` | `#3e3e3e` | 邊框、分隔線與未填滿軌道色 |
| `--w8-fill` | `#eaeaea` | `#2a2a2a` | 面板、清單項目懸停與對話框底色 |
| `--w8-font` | `"Segoe UI", "Microsoft JhengHei", ...` | 同左 | 系統標準字體堆疊 |

### 3.2 切換深色 / 淺色模式

只需在 `<html>` 標籤上設定 `data-theme="dark"` 或 `data-theme="light"`，全站所有元件與圖表皆會平滑過渡：

```html
<!-- 強制啟用深色模式 -->
<html lang="zh-Hant" data-theme="dark">
```

或透過 JavaScript 動態切換：

```javascript
Win8UI.setTheme('dark');  // 切換為深色模式
Win8UI.setTheme('light'); // 切換為淺色模式
```

### 3.3 Metro 官方內建色票 Class

你可以直接將以下色彩 Class 套用在磁貼（`.w8-tile`）、標籤（`.w8-tag`）、翻頁卡片（`.w8-flip-page`）或 Toast 通知（`.w8-toast`）上：

- `.w8-blue` (`#2d89ef` 經典藍)
- `.w8-green` (`#00a300` 市集綠)
- `.w8-orange` (`#da532c` 活力橘)
- `.w8-red` (`#b91d47` 洋紅)
- `.w8-purple` (`#7e3878` 深紫)
- `.w8-teal` (`#00aba9` 青綠)
- `.w8-magenta` (`#ff0097` 亮粉)
- `.w8-lime` (`#99b433` 萊姆綠)

---

## 4. 向量 SVG 圖示系統使用教學 (`data-ico`)

為了避免不同作業系統將字元符號渲染為彩色 Emoji 或造成垂直置中偏移，本套件將所有圖示封裝為 `1em × 1em` 的向量 SVG（`.w8-svg`），並自動繼承文字顏色（`currentColor`）。

### 4.1 基本用法

在任何空白行內標籤（如 `<i>` 或 `<span>`）加上 `data-ico="圖示名稱"`，`win8-ui.js` 在頁面載入時會自動注入對應的 `<svg>`：

```html
<button class="w8-btn"><i data-ico="search"></i> 搜尋資料</button>
<button class="w8-btn w8-primary"><i data-ico="download"></i> 匯出報表</button>
```

### 4.2 完整內建圖示鍵名對照表（共 42 組）

| 分類 | 可用的 `data-ico` 鍵名 |
| :--- | :--- |
| **系統與視窗** | `win`, `more` (`•••`), `menu`, `search`, `close`, `back`, `next`, `home`, `settings`, `desktop`, `device`, `expand` |
| **操作與編輯** | `plus`, `edit`, `check`, `box`, `pin`, `refresh`, `download`, `share` |
| **媒體與播放** | `music`, `play`, `pause`, `prev`, `nextTrack`, `shuffle`, `vol`, `mute`, `cc` |
| **通訊與生活** | `user`, `mail`, `phone`, `chat`, `cal`, `sun`, `star`, `map`, `camera`, `globe`, `game` |
| **檔案、安全與 BI** | `doc`, `folder`, `cloud`, `store`, `lock`, `shield`, `wifi`, `battery`, `bell`, `chart` |

---

## 5. Power View BI 商業智慧分析套件完整教學

本套件的 BI 模組嚴格遵循 **Microsoft Power View / Metro BI** 規範：摒棄 3D 陰影與花俏漸層，改以「巨型細字體 KPI 指標 + 純色向量微圖 + 交互式切片器 + 點擊變暗高亮」呈現高密度商業數據。

### 5.1 BI 戰情室儀表板 HTML 結構

將以下結構貼入你的網頁，即可獲得一組可即時切換區域的完整 BI 戰情室：

```html
<div class="w8-bi-dash" data-region="all" style="display:flex;flex-direction:column;gap:14px">
  <!-- 1. 交互式區域切片器 (BI Slicer) -->
  <div class="w8-bi-slicer" onclick="const b=event.target.closest('button');if(!b)return;for(const x of this.children)x.classList.remove('on');b.classList.add('on');Win8UI.biUpdate(this.closest('.w8-bi-dash'),b.dataset.r)">
    <button class="on" data-r="all">全部營運區</button>
    <button data-r="north">北區事業群</button>
    <button data-r="central">中區事業群</button>
    <button data-r="south">南區事業群</button>
  </div>

  <!-- 2. 四格巨型 KPI 趨勢微圖卡 -->
  <div class="w8-bi-kpis">
    <div class="w8-bi-kpi">
      <small>年度累計營收 (YTD REVENUE)</small>
      <div class="w8-bi-kpi-val" data-kpi-rev>$14.8M</div>
      <div class="w8-bi-kpi-bot">
        <span class="w8-bi-delta" data-kpi-rev-d>▲ +18.4% YoY</span>
        <svg class="w8-spark" viewBox="0 0 76 24"><polyline points="2,20 16,17 30,18 44,11 58,9 74,3"/></svg>
      </div>
    </div>
    <div class="w8-bi-kpi" style="border-left-color:#00a300">
      <small>營業毛利率 (GROSS MARGIN)</small>
      <div class="w8-bi-kpi-val" data-kpi-gm>42.6%</div>
      <div class="w8-bi-kpi-bot">
        <span class="w8-bi-delta" data-kpi-gm-d>▲ +3.1% 優於基準</span>
        <svg class="w8-spark" viewBox="0 0 76 24"><polyline style="stroke:#00a300" points="2,18 16,15 30,14 44,12 58,7 74,5"/></svg>
      </div>
    </div>
    <div class="w8-bi-kpi" style="border-left-color:#da532c">
      <small>企業授權轉換率 (CONVERSION)</small>
      <div class="w8-bi-kpi-val" data-kpi-cv>28.4%</div>
      <div class="w8-bi-kpi-bot">
        <span class="w8-bi-delta" data-kpi-cv-d>▲ +4.2% 本季新高</span>
        <svg class="w8-spark" viewBox="0 0 76 24"><polyline style="stroke:#da532c" points="2,21 16,19 30,13 44,14 58,8 74,4"/></svg>
      </div>
    </div>
    <div class="w8-bi-kpi" style="border-left-color:#7e3878">
      <small>雲端活躍席次 (ACTIVE SEATS)</small>
      <div class="w8-bi-kpi-val" data-kpi-st>84,210</div>
      <div class="w8-bi-kpi-bot">
        <span class="w8-bi-delta" data-kpi-st-d>▲ +9,420 新增</span>
        <svg class="w8-spark" viewBox="0 0 76 24"><polyline style="stroke:#7e3878" points="2,22 16,18 30,15 44,11 58,6 74,2"/></svg>
      </div>
    </div>
  </div>
</div>
```

### 5.2 串接真實後端 API 數據 (`BI_DATA`)

在你的應用程式 JavaScript 中，只要覆寫全域 `BI_DATA` 物件並呼叫 `Win8UI.biUpdate()`，即可自動重算 KPI 數字、SVG 環圈圖扇區周長（`stroke-dasharray`）以及長條圖高度：

```javascript
// 1. 從後端 API 取得最新營運數據後寫入 BI_DATA
fetch('/api/bi/summary')
  .then(res => res.json())
  .then(apiData => {
    BI_DATA.all = {
      rev: apiData.totalRevenue,      // 例如 '$18.2M'
      revD: apiData.revenueGrowth,    // 例如 '▲ +24.1% YoY'
      gm: apiData.grossMargin,        // 例如 '45.0%'
      gmD: apiData.marginNote,        // 若開頭為 '▼' 會自動顯示橘紅色警示 (.down)
      cv: apiData.conversionRate,     // 例如 '30.5%'
      cvD: apiData.conversionNote,
      st: apiData.activeSeats,        // 例如 '92,400'
      stD: apiData.seatsNote,
      segs: [50, 32, 18],             // 環圈圖三項產品線佔比（建議總和為 100）
      cols: [72, 85, 81, 98]          // Q1 ~ Q4 實際營收長條圖高度百分比 (0~100)
    };

    // 2. 觸發儀表板重新渲染
    const dash = document.querySelector('.w8-bi-dash');
    Win8UI.biUpdate(dash, dash.dataset.region || 'all');
  });
```

### 5.3 Cross-Highlighting 交互變暗對照原理

- 在 `.w8-donut-wrap`（環圈圖）與 `.w8-col-chart`（季度長條圖）中，點擊任一分類區塊時，系統會為容器加上 `.dim` 類別，並為選中項目加上 `.on` 類別。
- 未選中的項目透過 CSS `opacity: 0.25` 變暗，讓決策者既能聚焦單一指標，又不會失去對整體分佈比例的空間感；再次點擊同一項目即可恢復全亮狀態。

---

## 6. 八大分類核心元件實戰手冊（附完整 HTML 範例）

### 6.1 開始畫面磁貼與動態磚 (`w8-tiles` / `w8-live`)

磁貼網格基於 `56px × 56px` 基準單位與 `8px` 間距，支援四種標準尺寸與自動補位（`grid-auto-flow: dense`）：
- `.w8-sm`：1×1 小方塊（僅顯示圖示）
- `.w8-md`：2×2 標準中方塊（圖示 + 左下角標題 + 右上角數字徽章 `.w8-tile-badge`）
- `.w8-wide`：4×2 寬磁貼（適合天氣、新聞與雙層輪播動態磚 `.w8-live`）
- `.w8-lg`：4×4 大磁貼

```html
<div class="w8-tiles">
  <!-- 標準中方塊磁貼（含右上角未讀徽章與點擊全螢幕展開動畫） -->
  <a class="w8-tile w8-md w8-green" onclick="Win8UI.launchTile(this)">
    <span class="w8-tile-badge">3</span>
    <i data-ico="mail"></i>
    <b>郵件</b>
  </a>

  <!-- 雙層輪播動態磚 (Live Tile) -->
  <a class="w8-tile w8-live w8-wide w8-blue" onclick="Win8UI.launchTile(this)">
    <div><i data-ico="cal"></i><b>今日行程</b></div>
    <div><b>14:00 季度 BI 戰情檢視會議（會議室 A）</b></div>
  </a>
</div>
```

> **提示**：在 `.w8-tiles` 容器加上 `.editing` 類別並將子磁貼設為 `draggable="true"`，即可開啟「開始畫面自訂排列」晃動與拖曳換位模式。

---

### 6.2 四向邊緣系統列 (`NavBar` / `AppBar` / `Switcher` / `Charms`)

Windows 8.1 將螢幕四個邊緣定義為系統級控制區：
- **頂部 `NavBar` (`.w8-navbar`)**：橫向頁面導覽方塊列。
- **底部 `AppBar` (`.w8-appbar`)**：左右分群的圓形外框動作按鈕（全選/清除 vs 新增/編輯/釘選/刪除）。
- **左側 `App Switcher` (`.w8-switcher`)**：最近使用應用程式縮圖切換欄，支援點擊切換與右上角 `✕` 關閉工作。
- **右側 `Charms Bar` (`.w8-charms`)**：固定於螢幕右側的五鍵系統列（搜尋、共用、開始、裝置、設定）。

---

### 6.3 Modern 行事曆與語意縮放月曆 (`w8-cal`)

`.w8-cal` 採用雙欄設計：左側為月曆網格，右側為所選日期的當天行程時間軸與快速新增表單。

```html
<!-- 設定 data-y (年份)、data-m (0~11 月份)、data-sel (預設選取日期) -->
<div class="w8-cal" data-y="2026" data-m="10" data-sel="2026-11-19">
  <div class="w8-cal-main">
    <div class="w8-cal-hd">
      <button class="w8-cal-title" onclick="this.closest('.w8-cal-main').classList.toggle('zoomed')">2026 年 11 月 ▾</button>
      <div class="w8-cal-nav">
        <button onclick="Win8UI.calNav(this,0)">•</button>
        <button onclick="Win8UI.calNav(this,-1)">‹</button>
        <button onclick="Win8UI.calNav(this,1)">›</button>
      </div>
    </div>
    <div class="w8-cal-wk"><span>日</span><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span></div>
    <div class="w8-cal-grid"></div>
    <div class="w8-cal-months"></div>
  </div>
  <aside class="w8-cal-side">
    <div>
      <div style="font-size:12px;color:var(--w8-mute)">所選日期行程</div>
      <h3 class="w8-h2" style="font-size:24px;margin:2px 0 10px">11 月 19 日</h3>
      <div class="w8-cal-agenda"></div>
    </div>
    <form class="w8-cal-add" onsubmit="event.preventDefault();Win8UI.calAdd(this)">
      <input placeholder="新增當天行程..." required>
      <button class="w8-btn w8-primary" style="min-width:64px">新增</button>
    </form>
  </aside>
</div>
```

---

### 6.4 Win8.1 系統音量面板與滑桿 (`w81-vol-box`)

Windows 8.1 桌面版的標誌性白底黑框音量彈出面板，內建一鍵靜音記憶音量與主題輔色進度軌道：

```html
<div class="w81-vol-box">
  <div class="w81-vol-hd"><span>揚聲器 (Realtek High Definition Audio)</span><span>系統音量</span></div>
  <div class="w81-vol-row">
    <button aria-label="靜音" onclick="const r=this.nextElementSibling,o=r.nextElementSibling;if(+r.value>0){r.dataset.prev=r.value;r.value=0}else{r.value=r.dataset.prev||65}const v=+r.value;this.innerHTML=Win8UI.ico(v===0?'mute':'vol');r.style.setProperty('--v',v+'%');o.value=v"><span data-ico="vol"></span></button>
    <input class="w8-range" type="range" value="65" style="--v:65%" oninput="const v=+this.value;this.style.setProperty('--v',v+'%');this.nextElementSibling.value=v;this.previousElementSibling.innerHTML=Win8UI.ico(v===0?'mute':'vol')">
    <output>65</output>
  </div>
</div>
```

---

### 6.5 跨裝置互動模擬器（Windows Phone / Surface RT / Win8）

展示頁面中第一大分類提供三款可互動裝置模擬器（為保持版面清爽，**預設為收合隱藏狀態**）：
- **展開方式**：點擊頂部工具列的 **「展開裝置模擬器」**、分類標題右側的 **「展開模擬器 ▾」**，或在搜尋框輸入 `Surface` / `Mobile` 即可自動展開。
- **支援裝置**：
  1. **Windows Phone 8.1 手機模擬器**（`.w8-sim-phone`）：支援向右進入「所有應用程式清單」、點擊動態磚開啟全螢幕應用，以及底部實體三鍵（`← 返回`、`⊞ 開始`、`⌕ 搜尋`）。
  2. **Surface RT 平板模擬器**（`.w8-sim-surface`）：支援橫向寬螢幕動態磚、右側 Charms 側欄與螢幕下方邊框觸控式 Windows 開始鍵。
  3. **Windows 8 完整作業系統模擬器**（`.w8-sim-win8`）：支援「開始畫面」與「傳統桌面（含工作列與視窗）」之間的即時切換。

---

## 7. JavaScript SDK 全域 API 完整參考 (`window.Win8UI`)

引入 `win8-ui.js` 後，所有核心方法皆可透過 `window.Win8UI` 呼叫：

| 方法簽章 | 參數說明 | 功能描述 |
| :--- | :--- | :--- |
| `Win8UI.setAccent(hex)` | `hex: string`（如 `'#00a300'`） | 動態變更全站 `--w8-accent` 主題輔色。 |
| `Win8UI.setTheme(mode)` | `mode: 'light' \| 'dark'` | 切換全站淺色或深色模式。 |
| `Win8UI.pushToast(title, msg, cls?)` | `title`: 標題<br>`msg`: 內文<br>`cls`: 選填色彩 Class（如 `'w8-green'`） | 在螢幕右上角推送一張原生滑入式系統 Toast 通知（3.4 秒後自動退場）。 |
| `Win8UI.hydrateIcons(root?)` | `root: HTMLElement`（預設 `document`） | 掃描指定容器內所有 `[data-ico]` 元素並注入對應的向量 SVG。 |
| `Win8UI.ico(name)` | `name: string` | 回傳指定圖示名稱的原始 `<svg>...</svg>` 字串。 |
| `Win8UI.launchTile(tileEl)` | `tileEl: HTMLElement` | 觸發指定磁貼的 3D 翻轉放大全螢幕啟動過場（需搭配 `#w8Splash` DOM）。 |
| `Win8UI.closeSplash()` | 無 | 關閉全螢幕磁貼啟動畫面並縮回原磁貼位置。 |
| `Win8UI.biUpdate(dashEl, region)` | `dashEl`: `.w8-bi-dash` 元素<br>`region`: `'all' \| 'north' \| 'central' \| 'south'` | 根據 `BI_DATA[region]` 重新渲染 KPI 數字、環圈圖與長條圖。 |
| `Win8UI.biHighlight(wrapEl, segIdx)` | `wrapEl`: `.w8-donut-wrap` 元素<br>`segIdx`: `number` (`0, 1, 2`) | 切換環圈圖指定扇區的 Cross-Highlighting 高亮狀態。 |
| `Win8UI.biColHighlight(grpEl)` | `grpEl`: `.w8-col-grp` 元素 | 切換季度長條圖指定群組的變暗對照狀態。 |
| `Win8UI.renderCal(calEl)` | `calEl`: `.w8-cal` 元素 | 重新繪製指定行事曆元件的月份格線與當天行程清單。 |

---

## 8. 內建快捷鍵與螢幕熱點（Hot Corners）操作指南

- **螢幕右上角熱點（Hot Corner）**：在展示頁面中，將滑鼠游標移至瀏覽器視窗最右上角（距離右緣 `14px`、頂緣 `24px` 內）停留 `180ms`，系統會自動從右側滑出 **Charms Bar**，並在左下角顯示**系統大時鐘與網路／電量狀態**（可在右側 `Settings Flyout` 設定側欄中開啟或關閉此功能）。
- **`Ctrl / Cmd + Shift + C`**：快速切換顯示或隱藏右側 `Charms Bar`。
- **`Esc`**：一鍵關閉全螢幕磁貼啟動畫面、收合 `Charms Bar` 或關閉 `Settings Flyout` 設定側欄。

---

## 9. 常見問題與疑難排解 (FAQ)

### Q1：為什麼我在自己的網頁貼了 `<i data-ico="win"></i>` 卻沒有顯示圖示？
請確認：
1. 你已在 `<head>` 正確引入 `win8-ui.js`（且帶有 `defer` 屬性或放在 `<body>` 底部）。
2. 如果該 HTML 是透過 JavaScript 動態插入（例如 `innerHTML` 或前端框架渲染後），請在插入完成後手動呼叫一次 `Win8UI.hydrateIcons()`。

### Q2：我可以只使用 `win8-ui.css` 的樣式而不載入 `win8-ui.js` 嗎？
可以！如果你只需要按鈕（`.w8-btn`）、表單（`.w8-input`）、表格（`.w8-table`）、進度條（`.w8-bar`）或卡片排版，只引入 `win8-ui.css` 即可正常顯示；但若需要自動渲染 `[data-ico]` 向量 SVG 圖示、行事曆月曆網格、BI 切片器聯動或 Toast 通知佇列，則需要一併引入 `win8-ui.js`。

### Q3：如何把展示網頁正式部署到 GitHub Pages？
1. 將 `Win8 UI 元件庫.html` 改名為 `index.html` 並推送到 `a789a789/Windows8_UIKIT` 儲存庫的 `main` 分支根目錄。
2. 前往 [儲存庫的 Pages 設定頁面](https://github.com/a789a789/Windows8_UIKIT/settings/pages)，將 **Branch** 設為 `main` / `/ (root)` 並儲存。
3. 部署完成後，即可透過 `https://a789a789.github.io/Windows8_UIKIT/` 存取你的線上元件庫。

---

## 📄 授權條款 (License)

本專案採用 **[Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0)** 授權條款釋出（詳見儲存庫根目錄之 [`LICENSE`](./LICENSE) 檔案）。

在遵守 Apache License 2.0 條款的前提下，你可以自由地：
- 商業使用、修改、散布與再授權本專案之原始碼與衍生作品；
- 享有明確的專利授權保障（Patent Grant）；
- 散布時請保留原始版權聲明、授權條款副本及修改說明。
