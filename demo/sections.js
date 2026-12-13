/* Windows8_UIKIT 展示頁：元件分類與卡片資料（SECTIONS / C）
   原單檔展示頁內嵌 script，內容不變；$ 輔助函式亦在此定義。 */
const SECTIONS = [
  { id: 'simulators', icon: 'desktop', code: '01', color: 'w8-teal', wide: true, title: '一、跨裝置互動模擬器（Windows Mobile / Surface RT / Windows 8）', sub: '預設隱藏，點擊展開體驗 Windows Phone 8 手機、Surface RT 平板電腦與完整 Windows 8 作業系統切換', collapsed: true },
  { id: 'bi', icon: 'chart', code: '02', color: 'w8-blue', wide: true, title: '二、Power View BI 商業智慧分析圖表套件', sub: '純平面零陰影 Metro 視覺規範、巨型細字體 KPI、區域切片器連動與點擊變暗高亮（Cross-Highlighting）' },
  { id: 'tiles', icon: 'win', code: '03', color: 'w8-orange', title: '三、開始畫面磁貼與動態磚', sub: 'Windows 8.1 四級尺寸 (Small / Medium / Wide / Large)、3D 透視傾斜、拖曳重排與旋轉放大滿版' },
  { id: 'layout', icon: 'menu', code: '04', color: 'w8-purple', title: '四、系統四向邊緣列（NavBar / AppBar / Switcher / Charms）與應用 Bars', sub: '頂部 NavBar、底部 AppBar、左側 App Switcher、右側 Charms Bar、IE 11 與 Xbox 真實播放計時列' },
  { id: 'sliders', icon: 'vol', code: '05', color: 'w8-green', title: '五、滑桿與 Win8.1 系統音量控制', sub: '標準軌道、進度填色、刻度、垂直滑桿與白色方框系統音量彈出面板' },
  { id: 'forms', icon: 'edit', code: '06', color: 'w8-magenta', title: '六、表單、選擇器與個人化色盤', sub: '按鈕、三欄式日期時間選擇器、自動完成搜尋框、雙排色盤、開關與評分' },
  { id: 'data', icon: 'cal', code: '07', color: 'w8-lime', title: '七、行事曆月曆、人脈與媒體控制', sub: 'Modern 月曆語意縮放與日程時間軸、多選清單、People 翻轉方塊、媒體播放與進度' },
  { id: 'system', icon: 'shield', code: '08', color: 'w8-red', title: '八、系統安全、工作列、檔案選擇器與市集', sub: '登入與圖片密碼、桌面工作列、檔案選擇器、Wi-Fi 網路面板、UAC、電源選單與 Store PWA' }
];

const C = [
  /* 一、跨裝置互動模擬器（Windows Mobile / Surface RT / Windows 8） */
  {s:'simulators',t:'Windows Mobile / Windows Phone 8.1 互動手機模擬器',n:'w8-sim-phone',h:`<div class="w8-sim-phone">
  <div class="w8-wp-ear"></div>
  <div class="w8-wp-screen">
    <div class="w8-wp-status"><span style="display:inline-flex;align-items:center;gap:6px"><i data-ico="wifi"></i> 5G &nbsp; <i data-ico="battery"></i> 94%</span><span>18:20</span></div>
    <div class="w8-wp-views">
      <div class="w8-wp-start">
        <div class="w8-wp-grid">
          <a class="w8-tile w8-md w8-blue" onclick="wpOpen(this,'電話與通話記錄','phone')"><i data-ico="phone"></i><b>電話</b></a>
          <a class="w8-tile w8-md w8-green" onclick="wpOpen(this,'簡訊與聊天室','chat')"><span class="w8-tile-badge">2</span><i data-ico="chat"></i><b>訊息</b></a>
          <a class="w8-tile w8-wide w8-orange" onclick="wpOpen(this,'MSN 天氣 • 台北 28°C 晴','sun')"><i data-ico="sun"></i><b>天氣 28°</b></a>
          <a class="w8-tile w8-sm w8-purple" onclick="wpOpen(this,'Xbox 音樂播放器','music')"><i data-ico="music"></i></a>
          <a class="w8-tile w8-sm w8-teal" onclick="wpOpen(this,'Nokia HERE 地圖','map')"><i data-ico="map"></i></a>
          <a class="w8-tile w8-md w8-red" onclick="wpOpen(this,'Lumia Camera 相機','camera')"><i data-ico="camera"></i><b>相機</b></a>
          <a class="w8-tile w8-wide w8-magenta" onclick="wpOpen(this,'人脈動態消息 (People Hub)','user')"><i data-ico="user"></i><b>人脈動態</b></a>
        </div>
        <div class="w8-wp-more"><button aria-label="所有應用程式" title="查看所有應用程式" onclick="this.closest('.w8-wp-screen').classList.add('apps')"><span data-ico="next"></span></button></div>
      </div>
      <div class="w8-wp-all">
        <div style="display:flex;align-items:center;gap:8px;border-bottom:1px solid #333;padding-bottom:6px">
          <button style="border:0;background:none;color:#fff;font-size:16px;cursor:pointer;display:grid;place-items:center" onclick="this.closest('.w8-wp-screen').classList.remove('apps')"><span data-ico="back"></span></button>
          <span style="font:300 18px var(--w8-font)">所有應用程式</span>
        </div>
        <button class="w8-wp-app-row" onclick="wpOpen(this,'Internet Explorer Mobile','globe')"><i data-ico="globe"></i><span>Internet Explorer</span></button>
        <button class="w8-wp-app-row" onclick="wpOpen(this,'Office Mobile 文件','doc')"><i data-ico="doc"></i><span>Office Mobile</span></button>
        <button class="w8-wp-app-row" onclick="wpOpen(this,'OneDrive 雲端硬碟','cloud')"><i data-ico="cloud"></i><span>OneDrive</span></button>
        <button class="w8-wp-app-row" onclick="wpOpen(this,'Windows Phone 市集','store')"><i data-ico="store"></i><span>Windows 市集</span></button>
        <button class="w8-wp-app-row" onclick="wpOpen(this,'手機系統設定','settings')"><i data-ico="settings"></i><span>設定</span></button>
      </div>
    </div>
    <div class="w8-wp-overlay">
      <div>
        <div style="font-size:12px;opacity:.85">WINDOWS PHONE 8.1</div>
        <h4 style="font:200 28px/1.2 var(--w8-font);margin:6px 0 0" data-wp-title>應用程式</h4>
      </div>
      <div style="text-align:center"><i style="font-style:normal;font-size:64px;line-height:1;display:inline-flex" data-wp-icon></i></div>
      <div style="font-size:13px;opacity:.9">點擊下方實體「返回」或「開始」鍵退出</div>
    </div>
  </div>
  <div class="w8-wp-hw">
    <button aria-label="返回" title="返回 (Back)" onclick="const s=this.closest('.w8-sim-phone').querySelector('.w8-wp-screen');const ov=s.querySelector('.w8-wp-overlay');if(ov.classList.contains('on'))ov.classList.remove('on');else s.classList.remove('apps')"><span data-ico="back"></span></button>
    <button aria-label="開始" title="開始畫面 (Start)" onclick="const s=this.closest('.w8-sim-phone').querySelector('.w8-wp-screen');s.querySelector('.w8-wp-overlay').classList.remove('on');s.classList.remove('apps')"><span data-ico="win"></span></button>
    <button aria-label="搜尋" title="Bing 搜尋" onclick="wpOpen(this,'Bing 語音與網頁搜尋','search')"><span data-ico="search"></span></button>
  </div>
</div>`},
  {s:'simulators',t:'Surface RT 平板電腦互動模擬器（10.6 吋寬螢幕觸控邊框）',n:'w8-sim-surface',w:1,h:`<div class="w8-sim-surface">
  <div class="w8-rt-screen">
    <div class="w8-rt-top">
      <h3>開始 (Surface RT)</h3>
      <div class="w8-rt-user">
        <button class="w8-btn" style="background:rgba(255,255,255,.15);border-color:rgba(255,255,255,.4);color:#fff;font-size:12px;padding:4px 10px" onclick="this.closest('.w8-rt-screen').querySelector('.w8-rt-charms').classList.toggle('on')">Charms 側欄</button>
        <span>Surface User</span><i data-ico="user"></i>
      </div>
    </div>
    <div class="w8-rt-tiles">
      <div class="w8-rt-col">
        <a class="w8-tile w8-md w8-blue" onclick="rtOpen(this,'郵件 (Windows RT)','mail')"><i data-ico="mail"></i><b>郵件</b></a>
        <a class="w8-tile w8-md w8-green" onclick="rtOpen(this,'Office RT 2013 (Word / Excel)','doc')"><i data-ico="doc"></i><b>Office RT</b></a>
        <a class="w8-tile w8-wide w8-teal" onclick="rtOpen(this,'傳統桌面 (Windows RT Desktop)','desktop')"><i data-ico="desktop"></i><b>桌面</b></a>
      </div>
      <div class="w8-rt-col">
        <a class="w8-tile w8-wide w8-orange" onclick="rtOpen(this,'MSN 天氣 • 觸控天氣預報','sun')"><i data-ico="sun"></i><b>天氣 28°C</b></a>
        <a class="w8-tile w8-md w8-purple" onclick="rtOpen(this,'Internet Explorer 11 觸控版','globe')"><i data-ico="globe"></i><b>IE 11</b></a>
        <a class="w8-tile w8-md w8-red" onclick="rtOpen(this,'Windows 市集 (ARM)','store')"><i data-ico="store"></i><b>市集</b></a>
      </div>
      <div class="w8-rt-col">
        <a class="w8-tile w8-md w8-magenta" onclick="rtOpen(this,'SkyDrive 雲端檔案','cloud')"><i data-ico="cloud"></i><b>SkyDrive</b></a>
        <a class="w8-tile w8-md w8-lime" onclick="rtOpen(this,'Xbox 遊戲與娛樂','game')"><i data-ico="game"></i><b>Xbox 遊戲</b></a>
        <a class="w8-tile w8-wide w8-blue" onclick="rtOpen(this,'相機與相片集','camera')"><i data-ico="camera"></i><b>相片</b></a>
      </div>
    </div>
    <div class="w8-rt-appwin">
      <div class="w8-titlebar">
        <div class="w8-titlebar-t"><i data-rt-icon></i><span data-rt-title>Surface RT 應用程式</span></div>
        <div class="w8-win-ctrl"><button class="cls" onclick="this.closest('.w8-rt-appwin').classList.remove('on')"><span data-ico="close"></span></button></div>
      </div>
      <div style="flex:1;padding:24px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:10px">
        <i style="font-style:normal;font-size:56px;line-height:1;display:inline-flex;color:var(--w8-accent)" data-rt-big></i>
        <h3 class="w8-h2" data-rt-h>應用程式執行中</h3>
        <p class="w8-p">點擊平板下方邊框的「Windows 觸控鍵」可隨時返回開始畫面。</p>
      </div>
    </div>
    <div class="w8-rt-charms">
      <button onclick="this.parentElement.classList.remove('on');toast('Surface RT：搜尋')"><i data-ico="search"></i>搜尋</button>
      <button onclick="this.parentElement.classList.remove('on');toast('Surface RT：共用')"><i data-ico="share"></i>共用</button>
      <button onclick="this.parentElement.classList.remove('on');this.closest('.w8-rt-screen').querySelector('.w8-rt-appwin').classList.remove('on')"><i data-ico="win"></i>開始</button>
      <button onclick="this.parentElement.classList.remove('on');toast('Surface RT：第二螢幕投影')"><i data-ico="device"></i>裝置</button>
      <button onclick="this.parentElement.classList.remove('on');openFlyout()"><i data-ico="settings"></i>設定</button>
    </div>
  </div>
  <div class="w8-rt-bezel">
    <button class="w8-rt-winbtn" aria-label="Surface Windows 開始鍵" title="按下返回開始畫面" onclick="const s=this.closest('.w8-sim-surface').querySelector('.w8-rt-screen');s.querySelector('.w8-rt-appwin').classList.remove('on');s.querySelector('.w8-rt-charms').classList.remove('on')"><span data-ico="win"></span></button>
  </div>
</div>`},
  {s:'simulators',t:'Windows 8 完整系統互動模擬器（開始畫面動態磚 ↔ 桌面多視窗切換）',n:'w8-sim-win8',w:1,h:`<div class="w8-sim-win8">
  <div class="w8-os-desktop">
    <div class="w8-os-icons">
      <button class="w8-os-ico" onclick="osOpen(this.closest('.w8-sim-win8'),'這台電腦 (檔案總管)','desktop')"><i data-ico="desktop"></i><span>這台電腦</span></button>
      <button class="w8-os-ico" onclick="osOpen(this.closest('.w8-sim-win8'),'文件資料夾','folder')"><i data-ico="folder"></i><span>文件</span></button>
      <button class="w8-os-ico" onclick="osOpen(this.closest('.w8-sim-win8'),'Internet Explorer 11 桌面版','globe')"><i data-ico="globe"></i><span>IE 11</span></button>
      <button class="w8-os-ico" onclick="osOpen(this.closest('.w8-sim-win8'),'控制台 (Control Panel)','settings')"><i data-ico="settings"></i><span>控制台</span></button>
    </div>
    <div class="w8-os-win">
      <div class="w8-titlebar">
        <div class="w8-titlebar-t"><i data-ico="folder"></i><span data-os-wtitle>檔案總管</span></div>
        <div class="w8-win-ctrl"><button class="cls" onclick="this.closest('.w8-os-win').classList.remove('on')"><span data-ico="close"></span></button></div>
      </div>
      <div style="padding:16px;flex:1;display:flex;flex-direction:column;justify-content:space-between">
        <div>
          <h4 style="font:300 20px var(--w8-font);margin:0 0 6px" data-os-wh>這台電腦</h4>
          <p class="w8-p">本機磁碟 (C:) • 已用 42.8 GB / 128 GB SSD</p>
        </div>
        <div style="display:flex;gap:8px">
          <button class="w8-btn w8-primary" onclick="this.closest('.w8-sim-win8').classList.remove('desktop')">返回開始畫面</button>
          <button class="w8-btn" onclick="this.closest('.w8-os-win').classList.remove('on')">關閉視窗</button>
        </div>
      </div>
    </div>
    <div class="w8-taskbar">
      <div class="w8-tb-left">
        <button class="w8-tb-start" title="切換開始畫面 / 桌面" onclick="this.closest('.w8-sim-win8').classList.toggle('desktop')"><span data-ico="win"></span></button>
        <button class="w8-tb-app run on" title="檔案總管" onclick="osOpen(this.closest('.w8-sim-win8'),'這台電腦 (檔案總管)','folder')"><span data-ico="folder"></span></button>
        <button class="w8-tb-app run" title="Internet Explorer" onclick="osOpen(this.closest('.w8-sim-win8'),'Internet Explorer 11','globe')"><span data-ico="globe"></span></button>
      </div>
      <div class="w8-tb-tray">
        <span style="display:inline-flex;gap:6px"><span data-ico="wifi"></span><span data-ico="vol"></span><span data-ico="battery"></span></span>
        <div class="w8-tb-clock" onclick="toggleCharms()"><div>18:22</div><div style="font-size:10px">2026/11/19</div></div>
      </div>
    </div>
  </div>
  <div class="w8-os-start">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <h3 style="font:200 34px/1 var(--w8-font);margin:0">開始</h3>
      <div style="display:flex;align-items:center;gap:10px">
        <button class="w8-btn" style="background:rgba(255,255,255,.15);border-color:rgba(255,255,255,.5);color:#fff;font-size:13px" onclick="this.closest('.w8-sim-win8').classList.add('desktop')">切換至桌面 <span data-ico="desktop"></span></button>
        <span style="font-size:14px;display:inline-flex;align-items:center;gap:6px">Administrator <span data-ico="user"></span></span>
      </div>
    </div>
    <div class="w8-tiles" style="max-width:740px">
      <a class="w8-tile w8-wide w8-teal" onclick="this.closest('.w8-sim-win8').classList.add('desktop')"><i data-ico="desktop"></i><b>桌面 (Desktop)</b></a>
      <a class="w8-tile w8-md w8-blue" onclick="osOpen(this.closest('.w8-sim-win8'),'郵件應用程式','mail')"><i data-ico="mail"></i><b>郵件</b></a>
      <a class="w8-tile w8-md w8-green" onclick="osOpen(this.closest('.w8-sim-win8'),'行事曆','cal')"><i data-ico="cal"></i><b>行事曆</b></a>
      <a class="w8-tile w8-wide w8-orange" onclick="osOpen(this.closest('.w8-sim-win8'),'MSN 天氣預報','sun')"><i data-ico="sun"></i><b>天氣 28°C • 台北</b></a>
      <a class="w8-tile w8-md w8-purple" onclick="osOpen(this.closest('.w8-sim-win8'),'Xbox 音樂','music')"><i data-ico="music"></i><b>音樂</b></a>
      <a class="w8-tile w8-md w8-red" onclick="osOpen(this.closest('.w8-sim-win8'),'Windows 市集','store')"><i data-ico="store"></i><b>市集</b></a>
    </div>
    <div style="font-size:12px;opacity:.85">點擊「桌面」磁貼進入傳統桌面多視窗模式，或點擊左下角開始按鈕切換</div>
  </div>
</div>`},

  /* 二、Power View BI 商業智慧分析圖表套件 */
  {s:'bi',t:'BI 商業智慧戰情室儀表板（切片器連動 + KPI 微圖 + 點擊變暗高亮環圈與長條圖）',n:'w8-bi-slicer / w8-bi-kpis / w8-donut-wrap / w8-col-chart',w:1,h:`<div class="w8-bi-dash" data-region="all" style="width:100%;display:flex;flex-direction:column;gap:14px">
  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
    <div class="w8-bi-slicer" onclick="const b=event.target.closest('button');if(!b)return;for(const x of this.children)x.classList.remove('on');b.classList.add('on');biUpdate(this.closest('.w8-bi-dash'),b.dataset.r)">
      <button class="on" data-r="all">全部營運區</button>
      <button data-r="north">北區事業群</button>
      <button data-r="central">中區事業群</button>
      <button data-r="south">南區事業群</button>
    </div>
    <small style="color:var(--w8-mute)">Power View 交互式報表 • 點擊圖表區塊可觸發 Cross-Highlighting 變暗對照</small>
  </div>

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

  <div class="w8-bi-grid">
    <div class="w8-bi-panel">
      <h4>產品線營收佔比 <span>點擊圖例或環圈高亮</span></h4>
      <div class="w8-donut-wrap">
        <div class="w8-donut-box">
          <svg viewBox="0 0 100 100">
            <circle class="w8-donut-seg" data-seg="0" cx="50" cy="50" r="36" stroke="#2d89ef" stroke-dasharray="102 226.2" stroke-dashoffset="0" onclick="biHighlight(this.closest('.w8-donut-wrap'),0)"/>
            <circle class="w8-donut-seg" data-seg="1" cx="50" cy="50" r="36" stroke="#00a300" stroke-dasharray="68 226.2" stroke-dashoffset="-102" onclick="biHighlight(this.closest('.w8-donut-wrap'),1)"/>
            <circle class="w8-donut-seg" data-seg="2" cx="50" cy="50" r="36" stroke="#da532c" stroke-dasharray="56.2 226.2" stroke-dashoffset="-170" onclick="biHighlight(this.closest('.w8-donut-wrap'),2)"/>
          </svg>
          <div class="w8-donut-center"><b data-donut-val>45%</b><small data-donut-lbl>雲端平台</small></div>
        </div>
        <div class="w8-bi-legend">
          <div class="w8-bi-leg-item" data-seg="0" style="border-left-color:#2d89ef" onclick="biHighlight(this.closest('.w8-donut-wrap'),0)"><span>雲端平台</span><b>45%</b></div>
          <div class="w8-bi-leg-item" data-seg="1" style="border-left-color:#00a300" onclick="biHighlight(this.closest('.w8-donut-wrap'),1)"><span>企業授權</span><b>30%</b></div>
          <div class="w8-bi-leg-item" data-seg="2" style="border-left-color:#da532c" onclick="biHighlight(this.closest('.w8-donut-wrap'),2)"><span>裝置硬體</span><b>25%</b></div>
        </div>
      </div>
    </div>

    <div class="w8-bi-panel">
      <h4>季度實際 vs 預算對比 <span>點擊季度高亮</span></h4>
      <div class="w8-col-chart">
        <div class="w8-col-grp" onclick="biColHighlight(this)">
          <div class="w8-col-bars"><div class="w8-col-bar" data-q="0" style="height:68%"></div><div class="w8-col-bar sec" style="height:60%"></div></div>
          <span class="w8-col-lbl">Q1</span>
        </div>
        <div class="w8-col-grp" onclick="biColHighlight(this)">
          <div class="w8-col-bars"><div class="w8-col-bar" data-q="1" style="height:82%"></div><div class="w8-col-bar sec" style="height:72%"></div></div>
          <span class="w8-col-lbl">Q2</span>
        </div>
        <div class="w8-col-grp" onclick="biColHighlight(this)">
          <div class="w8-col-bars"><div class="w8-col-bar" data-q="2" style="height:76%"></div><div class="w8-col-bar sec" style="height:78%"></div></div>
          <span class="w8-col-lbl">Q3</span>
        </div>
        <div class="w8-col-grp" onclick="biColHighlight(this)">
          <div class="w8-col-bars"><div class="w8-col-bar" data-q="3" style="height:96%"></div><div class="w8-col-bar sec" style="height:84%"></div></div>
          <span class="w8-col-lbl">Q4</span>
        </div>
      </div>
      <div style="display:flex;gap:16px;font-size:12px;color:var(--w8-mute)">
        <span style="display:inline-flex;align-items:center;gap:6px"><i style="width:10px;height:10px;background:var(--w8-accent);display:inline-block"></i>實際營收</span>
        <span style="display:inline-flex;align-items:center;gap:6px"><i style="width:10px;height:10px;background:#00aba9;display:inline-block"></i>年度預算</span>
      </div>
    </div>
  </div>
</div>`},
  {s:'bi',t:'BI 通路貢獻堆疊橫條圖與 KPI 目標子彈圖（Stacked Bar & Bullet Chart）',n:'w8-stack-list / w8-bullet-list',w:1,h:`<div class="w8-bi-grid">
  <div class="w8-bi-panel">
    <h4>各通路營收構成（100% 堆疊橫條） <span>直銷 / 經銷 / 線上</span></h4>
    <div class="w8-stack-list">
      <div class="w8-stack-row">
        <div class="w8-stack-hd"><b>Azure 雲端服務</b><span>52% / 28% / 20%</span></div>
        <div class="w8-stack-bar"><i style="width:52%;background:#2d89ef"></i><i style="width:28%;background:#00a300"></i><i style="width:20%;background:#da532c"></i></div>
      </div>
      <div class="w8-stack-row">
        <div class="w8-stack-hd"><b>Office 365 企業版</b><span>38% / 44% / 18%</span></div>
        <div class="w8-stack-bar"><i style="width:38%;background:#2d89ef"></i><i style="width:44%;background:#00a300"></i><i style="width:18%;background:#da532c"></i></div>
      </div>
      <div class="w8-stack-row">
        <div class="w8-stack-hd"><b>Surface 商用裝置</b><span>25% / 40% / 35%</span></div>
        <div class="w8-stack-bar"><i style="width:25%;background:#2d89ef"></i><i style="width:40%;background:#00a300"></i><i style="width:35%;background:#da532c"></i></div>
      </div>
    </div>
  </div>

  <div class="w8-bi-panel">
    <h4>KPI 目標達成率子彈圖（Bullet Chart） <span>紅線為季度目標</span></h4>
    <div class="w8-bullet-list">
      <div>
        <div class="w8-bullet-hd"><b>新客戶開發數</b><span>112%（超越目標 85%）</span></div>
        <div class="w8-bullet"><div class="w8-bullet-val" style="width:94%;background:#00a300"></div><div class="w8-bullet-target" style="left:85%"></div></div>
      </div>
      <div>
        <div class="w8-bullet-hd"><b>雲端續約率</b><span>88%（目標 90%）</span></div>
        <div class="w8-bullet"><div class="w8-bullet-val" style="width:88%"></div><div class="w8-bullet-target" style="left:90%"></div></div>
      </div>
      <div>
        <div class="w8-bullet-hd"><b>平均客單價 (ARPU)</b><span>76%（目標 80%）</span></div>
        <div class="w8-bullet"><div class="w8-bullet-val" style="width:76%;background:#da532c"></div><div class="w8-bullet-target" style="left:80%"></div></div>
      </div>
    </div>
  </div>
</div>`},

  /* 三、開始畫面磁貼與動態磚 */
  {s:'tiles',t:'開始畫面磁貼（Win8.1 四種尺寸 + 拖曳重排 + 點擊旋轉放大滿版）',n:'w8-tile / w8-sm / w8-md / w8-wide / w8-lg',w:1,h:`<div style="display:flex;justify-content:space-between;align-items:center;width:100%;margin-bottom:4px">
  <small style="color:var(--w8-mute)">點擊磁貼可 3D 翻轉放大至全螢幕；開啟「自訂排列」可直接拖曳磁貼交換位置</small>
  <button class="w8-btn" style="font-size:13px;padding:4px 10px" onclick="const g=this.parentElement.nextElementSibling;const ed=g.classList.toggle('editing');g.querySelectorAll('.w8-tile').forEach(t=>t.draggable=ed);this.textContent=ed?'完成排列':'自訂排列'">自訂排列</button>
</div>
<div class="w8-tiles" ondragstart="const t=event.target.closest('.w8-tile');if(!t)return;window._dragTile=t;t.classList.add('dragging')" ondragover="event.preventDefault();const t=event.target.closest('.w8-tile');if(t&&t!==window._dragTile)t.classList.add('drag-over')" ondragleave="const t=event.target.closest('.w8-tile');if(t)t.classList.remove('drag-over')" ondrop="event.preventDefault();const t=event.target.closest('.w8-tile'),d=window._dragTile;if(t)t.classList.remove('drag-over');if(t&&d&&t!==d){const p=t.parentNode,n=t.nextSibling===d?t:t.nextSibling;p.insertBefore(t,d);p.insertBefore(d,n);toast('已更新開始畫面磁貼位置')}" ondragend="if(window._dragTile)window._dragTile.classList.remove('dragging');this.querySelectorAll('.drag-over').forEach(x=>x.classList.remove('drag-over'))">
  <a class="w8-tile w8-md" onclick="if(!this.parentElement.classList.contains('editing'))launchTile(this)"><i data-ico="user"></i><b>聯絡人</b></a>
  <a class="w8-tile w8-md w8-green" onclick="if(!this.parentElement.classList.contains('editing'))launchTile(this)"><span class="w8-tile-badge">3</span><i data-ico="mail"></i><b>郵件</b></a>
  <a class="w8-tile w8-wide w8-orange" onclick="if(!this.parentElement.classList.contains('editing'))launchTile(this)"><i data-ico="sun"></i><b>天氣 28°C • 晴時多雲</b></a>
  <a class="w8-tile w8-lg w8-purple" onclick="if(!this.parentElement.classList.contains('editing'))launchTile(this)"><i data-ico="music"></i><b>Xbox 音樂</b></a>
  <a class="w8-tile w8-sm w8-teal" title="首頁" onclick="if(!this.parentElement.classList.contains('editing'))launchTile(this)"><i data-ico="home"></i></a>
  <a class="w8-tile w8-sm w8-red" title="最愛" onclick="if(!this.parentElement.classList.contains('editing'))launchTile(this)"><i data-ico="star"></i></a>
  <a class="w8-tile w8-sm w8-lime" title="設定" onclick="if(!this.parentElement.classList.contains('editing'))launchTile(this)"><i data-ico="settings"></i></a>
  <a class="w8-tile w8-sm w8-magenta" title="雲端" onclick="if(!this.parentElement.classList.contains('editing'))launchTile(this)"><i data-ico="cloud"></i></a>
  <a class="w8-tile w8-wide w8-blue" onclick="if(!this.parentElement.classList.contains('editing'))launchTile(this)"><span class="w8-tile-badge">5</span><i data-ico="store"></i><b>Windows 市集</b></a>
</div>`},
  {s:'tiles',t:'動態磁貼（Live Tile 雙層輪播 + 點擊滿版展開）',n:'w8-live',w:1,h:`<div class="w8-tiles">
  <a class="w8-tile w8-live w8-wide w8-blue" onclick="launchTile(this)">
    <div><i data-ico="mail"></i><b>3 封新郵件</b></div>
    <div><b>王小明：明天上午 10:00 專案會議別忘了帶資料</b></div>
  </a>
  <a class="w8-tile w8-live w8-md w8-magenta" onclick="launchTile(this)">
    <div><i data-ico="sun"></i><b>台北天氣</b></div>
    <div><span style="font:200 32px/1 var(--w8-font)">28°</span><b>體感舒適</b></div>
  </a>
  <a class="w8-tile w8-live w8-wide w8-green" onclick="launchTile(this)">
    <div><i data-ico="cal"></i><b>行事曆</b></div>
    <div><b>14:00 系統架構檢視（會議室 A）</b></div>
  </a>
</div>`},

  /* 四、系統四向邊緣列與應用 Bars */
  {s:'layout',t:'Windows 8 / 8.1 四向邊緣系統列：NavBar / AppBar / Switcher / Charms Bar',n:'w8-navbar / w8-appbar / w8-switcher / w8-charms',w:1,h:`<div style="width:100%;border:2px solid var(--w8-line);background:var(--w8-surface);overflow:hidden">
  <nav class="w8-navbar" aria-label="頂部 NavBar" onclick="const b=event.target.closest('button');if(!b)return;for(const x of this.children)x.classList.remove('on');b.classList.add('on');const t=this.parentElement.querySelector('[data-active-app]');t.textContent=b.querySelector('span').textContent;t.parentElement.classList.remove('w8-anim-enter');void t.offsetWidth;t.parentElement.classList.add('w8-anim-enter')">
    <button class="on"><i data-ico="home"></i><span>首頁總覽</span></button>
    <button><i data-ico="mail"></i><span>收件匣</span></button>
    <button><i data-ico="cal"></i><span>行事曆</span></button>
    <button><i data-ico="user"></i><span>人脈聯絡人</span></button>
    <button><i data-ico="cloud"></i><span>SkyDrive</span></button>
  </nav>
  <div style="display:flex;min-height:245px;align-items:stretch">
    <aside class="w8-switcher" aria-label="App Switcher 切換器">
      <div class="w8-switcher-hd">最近使用 (Switcher)</div>
      <div class="w8-sw-item w8-blue on" onclick="if(event.target.closest('.x')){this.style.transform='translateX(-110%)';this.style.opacity='0';setTimeout(()=>this.remove(),180);return}for(const x of this.parentElement.querySelectorAll('.w8-sw-item'))x.classList.remove('on');this.classList.add('on');const t=this.closest('.w8-switcher').nextElementSibling.querySelector('[data-active-app]');t.textContent=this.querySelector('b').textContent;t.parentElement.classList.remove('w8-anim-enter');void t.offsetWidth;t.parentElement.classList.add('w8-anim-enter')">
        <span class="x" title="關閉應用程式" data-ico="close"></span><i data-ico="win"></i><b>開始畫面</b>
      </div>
      <div class="w8-sw-item w8-green" onclick="if(event.target.closest('.x')){this.style.transform='translateX(-110%)';this.style.opacity='0';setTimeout(()=>this.remove(),180);return}for(const x of this.parentElement.querySelectorAll('.w8-sw-item'))x.classList.remove('on');this.classList.add('on');const t=this.closest('.w8-switcher').nextElementSibling.querySelector('[data-active-app]');t.textContent=this.querySelector('b').textContent;t.parentElement.classList.remove('w8-anim-enter');void t.offsetWidth;t.parentElement.classList.add('w8-anim-enter')">
        <span class="x" title="關閉應用程式" data-ico="close"></span><i data-ico="music"></i><b>Xbox 音樂</b>
      </div>
      <div class="w8-sw-item w8-orange" onclick="if(event.target.closest('.x')){this.style.transform='translateX(-110%)';this.style.opacity='0';setTimeout(()=>this.remove(),180);return}for(const x of this.parentElement.querySelectorAll('.w8-sw-item'))x.classList.remove('on');this.classList.add('on');const t=this.closest('.w8-switcher').nextElementSibling.querySelector('[data-active-app]');t.textContent=this.querySelector('b').textContent;t.parentElement.classList.remove('w8-anim-enter');void t.offsetWidth;t.parentElement.classList.add('w8-anim-enter')">
        <span class="x" title="關閉應用程式" data-ico="close"></span><i data-ico="sun"></i><b>MSN 天氣</b>
      </div>
    </aside>
    <div class="w8-anim-enter" style="flex:1;min-width:0;padding:18px;display:flex;flex-direction:column;justify-content:center;gap:10px">
      <div style="font-size:12px;color:var(--w8-mute)">Windows 8 / 8.1 四向螢幕邊緣互動架構</div>
      <h3 class="w8-h2" data-active-app>首頁總覽</h3>
      <p class="w8-p">上方為頂部 <b>NavBar</b> 頁面導覽列、左側為 <b>App Switcher</b> 應用程式切換器、右側為 <b>Charms Bar</b> 常用工具列、下方為 <b>AppBar</b> 應用程式指令列。</p>
      <div><button class="w8-btn w8-primary" onclick="event.stopPropagation();toggleCharms(1)">喚出全螢幕右側 Charms Bar</button></div>
    </div>
    <aside class="w8-charms-inline" aria-label="Charms Bar 預覽">
      <button onclick="$('#filterInput').focus();toast('Charms：搜尋')"><i data-ico="search"></i>搜尋</button>
      <button onclick="openFreeCodePenModal()"><i data-ico="share"></i>匯出</button>
      <button onclick="toast('Charms：回到開始畫面')"><i data-ico="win"></i>開始</button>
      <button onclick="pushToast('裝置與投影','已偵測到無線顯示器');toast('Charms：投影與第二螢幕')"><i data-ico="device"></i>裝置</button>
      <button onclick="openFlyout()"><i data-ico="settings"></i>設定</button>
    </aside>
  </div>
  <nav class="w8-appbar" aria-label="底部 AppBar">
    <div class="w8-appbar-grp">
      <button onclick="toast('AppBar：全選項目')"><i data-ico="check"></i>全選</button>
      <button onclick="toast('AppBar：清除選取')"><i data-ico="box"></i>清除</button>
    </div>
    <div class="w8-appbar-grp">
      <button onclick="toast('AppBar：新增項目')"><i data-ico="plus"></i>新增</button>
      <button onclick="toast('AppBar：編輯項目')"><i data-ico="edit"></i>編輯</button>
      <button onclick="pushToast('開始畫面','已將目前項目釘選至開始畫面')"><i data-ico="pin"></i>釘選</button>
      <button onclick="toast('AppBar：刪除項目')"><i data-ico="close"></i>刪除</button>
    </div>
  </nav>
</div>`},
  {s:'layout',t:'Internet Explorer 11 Modern 底部網址與分頁縮圖列（IE Bar）',n:'w8-ie-bar',w:1,h:`<div class="w8-ie-bar">
  <div class="w8-ie-load"></div>
  <div class="w8-ie-tabs" onclick="const t=event.target.closest('.w8-ie-tab');if(!t)return;if(event.target.closest('.x')){t.style.transform='scale(.85)';t.style.opacity='0';setTimeout(()=>t.remove(),150);return}for(const x of this.querySelectorAll('.w8-ie-tab'))x.classList.remove('on');t.classList.add('on');const bar=this.parentElement;bar.querySelector('input').value=t.dataset.url;ieLoad(bar)">
    <div class="w8-ie-tab on" data-url="https://www.msn.com/zh-tw"><b>MSN 台灣 — 新聞與天氣</b><small>msn.com</small><span class="x" title="關閉分頁" data-ico="close"></span></div>
    <div class="w8-ie-tab" data-url="https://www.microsoft.com/windows"><b>Windows 8.1 官方介紹</b><small>microsoft.com</small><span class="x" title="關閉分頁" data-ico="close"></span></div>
    <div class="w8-ie-tab" data-url="https://onedrive.live.com"><b>SkyDrive 雲端硬碟</b><small>onedrive.live.com</small><span class="x" title="關閉分頁" data-ico="close"></span></div>
    <button class="w8-ie-new" aria-label="新增分頁" onclick="const n=document.createElement('div');n.className='w8-ie-tab';n.dataset.url='about:tabs';n.innerHTML='<b>新索引標籤</b><small>常用網站</small><span class=\'x\' title=\'關閉分頁\'>'+ico('close')+'</span>';this.before(n);n.click()"><span data-ico="plus"></span></button>
  </div>
  <div class="w8-ie-nav">
    <button class="w8-ie-cbtn" aria-label="上一頁" onclick="ieLoad(this.closest('.w8-ie-bar'));toast('IE 11：上一頁')"><span data-ico="back"></span></button>
    <button class="w8-ie-cbtn" aria-label="下一頁" onclick="ieLoad(this.closest('.w8-ie-bar'));toast('IE 11：下一頁')"><span data-ico="next"></span></button>
    <div class="w8-ie-url">
      <span style="color:#00a300;font-size:14px;display:inline-flex" data-ico="lock"></span>
      <input value="https://www.msn.com/zh-tw" aria-label="網址列" onkeydown="if(event.key==='Enter')ieLoad(this.closest('.w8-ie-bar'))">
      <button title="重新整理" onclick="ieLoad(this.closest('.w8-ie-bar'));toast('重新整理網頁')"><span data-ico="refresh"></span></button>
      <button title="加入我的最愛" onclick="toast('已加入我的最愛')"><span data-ico="star"></span></button>
    </div>
    <button class="w8-ie-cbtn" aria-label="釘選網站" title="釘選網站到開始畫面" onclick="pushToast('Internet Explorer 11','已將此網站釘選至開始畫面動態磚')"><span data-ico="pin"></span></button>
    <button class="w8-ie-cbtn" aria-label="頁面工具" title="頁面工具" onclick="toast('開啟 IE 頁面工具選單')"><span data-ico="more"></span></button>
  </div>
</div>`},
  {s:'layout',t:'Xbox 音樂全域播放控制列（Xbox Music Bar — 支援即時播放與切歌）',n:'w8-xbox-bar',w:1,h:`<div class="w8-xbox-bar" data-track="0">
  <div class="w8-xbox-art"><span data-ico="music"></span></div>
  <div class="w8-xbox-meta">
    <b>Metro Horizon (Win8 Theme)</b>
    <small>Xbox Music Studio • 精選專輯</small>
  </div>
  <div class="w8-xbox-mid">
    <div class="w8-xbox-btns">
      <button title="隨機播放" onclick="this.classList.toggle('on')"><span data-ico="shuffle"></span></button>
      <button aria-label="上一首" onclick="xboxStep(this.closest('.w8-xbox-bar'),-1)"><span data-ico="prev"></span></button>
      <button class="big" aria-label="播放與暫停" onclick="xboxToggle(this.closest('.w8-xbox-bar'))"><span data-ico="play"></span></button>
      <button aria-label="下一首" onclick="xboxStep(this.closest('.w8-xbox-bar'),1)"><span data-ico="nextTrack"></span></button>
      <button title="重複播放" onclick="this.classList.toggle('on')"><span data-ico="refresh"></span></button>
    </div>
    <div class="w8-xbox-prog">
      <span>01:36</span>
      <input class="w8-range" type="range" value="42" style="--v:42%" oninput="this.style.setProperty('--v',this.value+'%');const s=Math.round(this.value*2.25);this.previousElementSibling.textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')">
      <span>03:45</span>
    </div>
  </div>
  <div class="w8-xbox-btns">
    <button title="音量" onclick="toast('Xbox Music 音量：85%')"><span data-ico="vol"></span></button>
    <button title="立即播放清單" onclick="toast('開啟目前播放佇列')"><span data-ico="menu"></span></button>
  </div>
</div>`},
  {s:'layout',t:'Xbox 視訊全螢幕懸浮播放控制列（Xbox Video Overlay Bar — 支援即時播放與字幕）',n:'w8-video-box / w8-video-bar',w:1,h:`<div class="w8-video-box">
  <div class="w8-video-top">
    <button aria-label="返回" onclick="toast('退出視訊播放')"><span data-ico="back"></span></button>
    <div>
      <div style="font:300 18px/1.1 var(--w8-font)">Windows 8.1 Surface 發表會紀錄片.mp4</div>
      <small style="opacity:.75">1080p HD • 杜比音效</small>
    </div>
  </div>
  <div class="w8-video-center" onclick="videoToggle(this.parentElement)"><span><i data-ico="play"></i> 點擊畫面或下方按鈕開始播放</span></div>
  <div class="w8-video-sub">CC：[旁白] 歡迎體驗全新 Windows 8.1 觸控與多工介面</div>
  <div class="w8-video-bar">
    <div class="w8-video-seek">
      <span>04:12</span>
      <input class="w8-range" type="range" value="35" style="--v:35%" oninput="this.style.setProperty('--v',this.value+'%');const s=Math.round(this.value*7.2);this.previousElementSibling.textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')">
      <span>12:00</span>
    </div>
    <div class="w8-video-ctrl">
      <div class="w8-video-grp">
        <button onclick="const sub=this.closest('.w8-video-box').querySelector('.w8-video-sub');const on=sub.classList.toggle('on');this.classList.toggle('on',on);toast(on?'已開啟 CC 繁體中文字幕':'已關閉字幕')"><span data-ico="cc"></span> 字幕</button>
        <button onclick="toast('音訊軌道：中文 / 英文')"><span data-ico="music"></span> 音訊</button>
      </div>
      <div class="w8-video-grp">
        <button class="cbtn" aria-label="倒轉 10 秒" onclick="const r=this.closest('.w8-video-bar').querySelector('input');r.value=Math.max(0,+r.value-5);r.dispatchEvent(new Event('input'))"><span data-ico="back"></span></button>
        <button class="cbtn" data-vplay aria-label="播放暫停" onclick="videoToggle(this.closest('.w8-video-box'))"><span data-ico="play"></span></button>
        <button class="cbtn" aria-label="快轉 30 秒" onclick="const r=this.closest('.w8-video-bar').querySelector('input');r.value=Math.min(100,+r.value+8);r.dispatchEvent(new Event('input'))"><span data-ico="next"></span></button>
      </div>
      <div class="w8-video-grp">
        <button onclick="toast('切換畫面比例：填滿螢幕')"><span data-ico="expand"></span> 比例</button>
      </div>
    </div>
  </div>
</div>`},
  {s:'layout',t:'Win8.1 CommandBar 精簡底部指令列（全 SVG 三點展開，零跑版）',n:'w8-cmdbar',h:`<div class="w8-cmdbar">
  <div class="w8-cmdbar-sec">
    <button onclick="pushToast('CommandBar','已釘選到開始畫面')">釘選到開始畫面</button>
    <button onclick="toast('檢視項目內容')">檢視詳細資訊</button>
  </div>
  <div class="w8-cmdbar-row">
    <button class="w8-cmdbar-btn" onclick="toast('新增')"><i data-ico="plus"></i><span>新增</span></button>
    <button class="w8-cmdbar-btn" onclick="toast('編輯')"><i data-ico="edit"></i><span>編輯</span></button>
    <button class="w8-cmdbar-btn" onclick="toast('刪除')"><i data-ico="close"></i><span>刪除</span></button>
    <button class="w8-cmdbar-more" aria-label="展開更多" onclick="this.closest('.w8-cmdbar').classList.toggle('open')"><span data-ico="more"></span></button>
  </div>
</div>`},
  {s:'layout',t:'頁首返回鈕與標準頁首列',n:'w8-header',h:`<header class="w8-header">
  <button aria-label="返回" onclick="toast('返回上一頁')"><span data-ico="back"></span></button>
  <h1>電腦設定</h1>
</header>`},
  {s:'layout',t:'Semantic Zoom 語意縮放（點擊群組標題切換總覽方塊）',n:'w8-szoom',w:1,h:`<div class="w8-szoom">
  <div class="w8-szoom-in">
    <div class="w8-szoom-grp" data-g="A">
      <button class="w8-szoom-hdr" onclick="this.closest('.w8-szoom').classList.add('zoomed')">A ▾</button>
      <div class="w8-szoom-items"><div>Alarm 鬧鐘</div><div>App Store 市集</div></div>
    </div>
    <div class="w8-szoom-grp" data-g="C">
      <button class="w8-szoom-hdr" onclick="this.closest('.w8-szoom').classList.add('zoomed')">C ▾</button>
      <div class="w8-szoom-items"><div>Calendar 行事曆</div><div>Camera 相機</div></div>
    </div>
    <div class="w8-szoom-grp" data-g="M">
      <button class="w8-szoom-hdr" onclick="this.closest('.w8-szoom').classList.add('zoomed')">M ▾</button>
      <div class="w8-szoom-items"><div>Mail 郵件</div><div>Maps 地圖</div></div>
    </div>
    <div class="w8-szoom-grp" data-g="S">
      <button class="w8-szoom-hdr" onclick="this.closest('.w8-szoom').classList.add('zoomed')">S ▾</button>
      <div class="w8-szoom-items"><div>Settings 電腦設定</div><div>SkyDrive 雲端</div></div>
    </div>
  </div>
  <div class="w8-szoom-out" onclick="const b=event.target.closest('button');if(!b)return;const z=this.parentElement;z.classList.remove('zoomed');const g=z.querySelector('[data-g='+b.textContent+']');if(g)g.scrollIntoView({behavior:'smooth',inline:'start'})">
    <button>A</button><button>C</button><button>M</button><button>S</button>
  </div>
</div>`},
  {s:'layout',t:'Snap View 雙視窗並排貼齊（可拖曳三白點分隔條）',n:'w8-snap',w:1,h:`<div class="w8-snap">
  <div class="w8-snap-app w8-blue" style="flex:0 0 42%">
    <div><h3>郵件</h3><p style="margin:6px 0 0;opacity:.9;font-size:13px">左側貼齊視窗：可拖曳中間黑色三白點分隔條調整比例</p></div>
    <span style="font-size:12px;opacity:.8">42% 寬度</span>
  </div>
  <div class="w8-snap-div" title="左右拖曳調整並排視窗比例" onpointerdown="const s=this.parentElement,left=s.firstElementChild;s.classList.add('dragging');this.setPointerCapture(event.pointerId);this.onpointermove=e=>{const r=s.getBoundingClientRect(),p=Math.round(Math.max(25,Math.min((e.clientX-r.left)/r.width*100,75)));left.style.flexBasis=p+'%';left.querySelector('span').textContent=p+'% 寬度'};this.onpointerup=()=>{s.classList.remove('dragging');this.onpointermove=null}"><i></i><i></i><i></i></div>
  <div class="w8-snap-app w8-teal" style="flex:1">
    <div><h3>瀏覽器 IE 11</h3><p style="margin:6px 0 0;opacity:.9;font-size:13px">右側貼齊視窗：支援 Windows 8.1 任意比例分割貼齊</p></div>
    <span style="font-size:12px;opacity:.8">自動填滿剩餘空間</span>
  </div>
</div>`},
  {s:'layout',t:'Windows 8.1 鎖定畫面與向上滑動解鎖（Lock Screen）',n:'w8-lock',h:`<div class="w8-lock-wrap">
  <div class="w8-lock-behind">
    <h2 class="w8-h2">已解鎖進入開始畫面</h2>
    <p class="w8-p">你已成功向上滑動解鎖 Windows 8.1 鎖定畫面。</p>
    <button class="w8-btn w8-primary" onclick="this.closest('.w8-lock-wrap').querySelector('.w8-lock').classList.remove('unlocked')">重新鎖定畫面</button>
  </div>
  <div class="w8-lock" onpointerdown="const el=this,sy=event.clientY,st=Date.now();el.classList.add('dragging');el.setPointerCapture(event.pointerId);el.onpointermove=e=>{const dy=Math.min(0,e.clientY-sy);el.style.transform='translateY('+dy+'px)'};el.onpointerup=e=>{el.classList.remove('dragging');el.style.transform='';if(e.clientY-sy<-55||(Math.abs(e.clientY-sy)<6&&Date.now()-st<260))el.classList.add('unlocked');el.onpointermove=null}">
    <div class="w8-lock-hint">▲ 按住向上拖曳或點擊解鎖</div>
    <div class="w8-lock-bot">
      <div>
        <div class="w8-lock-time">17:45</div>
        <div class="w8-lock-date">星期四, 11月 19日</div>
      </div>
      <div class="w8-lock-badges">
        <span><i data-ico="mail"></i> 3</span>
        <span><i data-ico="cal"></i> 1</span>
        <span><i data-ico="wifi"></i> <i data-ico="battery"></i></span>
      </div>
    </div>
  </div>
</div>`},
  {s:'layout',t:'中樞版型（Hub 橫向捲動分區）',n:'w8-hub',w:1,h:`<div class="w8-hub">
  <section><h2>精選</h2><p>Windows 8 經典橫向捲動內容區段，每個區段皆擁有獨立的細字大標題。</p><button class="w8-btn">查看全部</button></section>
  <section><h2>最近開啟</h2><p>可自由放入清單、磁貼群組或任何 Modern 控制項。</p><button class="w8-btn">開啟專案</button></section>
  <section><h2>系統設定</h2><p>透過充足留白與細字重呈現 Metro 的視覺層次。</p><button class="w8-btn">管理</button></section>
</div>`},
  {s:'layout',t:'分頁標題（Pivot 大字切換與滑入動畫）',n:'w8-pivot',h:`<div class="w8-pivot" onchange="const idx=[...this.querySelectorAll('input')].indexOf(event.target);if(idx<0)return;this.querySelectorAll('.w8-pivot-panel').forEach((p,i)=>p.classList.toggle('on',i===idx))">
  <div class="w8-pivot-hd">
    <input type="radio" name="pv" id="pv1" checked><label for="pv1">全部</label>
    <input type="radio" name="pv" id="pv2"><label for="pv2">未讀</label>
    <input type="radio" name="pv" id="pv3"><label for="pv3">已標記</label>
  </div>
  <div class="w8-pivot-panel on">顯示所有 12 則項目，切換上方大字標題可體驗 Metro 橫向進場動畫。</div>
  <div class="w8-pivot-panel">目前有 3 則尚未讀取的新訊息。</div>
  <div class="w8-pivot-panel">已釘選與標記重要星號的專案清單。</div>
</div>`},
  {s:'layout',t:'頁面滑桿：水平與垂直（FlipView）',n:'w8-flip / w8-v',h:`<div class="w8-flip">
  <div class="w8-flip-track" onscroll="const idx=Math.round(this.scrollLeft/this.clientWidth);this.parentElement.querySelectorAll('.w8-flip-dots i').forEach((d,i)=>d.classList.toggle('on',i===idx))">
    <div class="w8-flip-page w8-blue"><h3>水平頁面 1</h3><p>左右滑動或點擊兩側箭頭切換</p></div>
    <div class="w8-flip-page w8-teal"><h3>水平頁面 2</h3><p>支援觸控橫向吸附捲動</p></div>
    <div class="w8-flip-page w8-purple"><h3>水平頁面 3</h3><p>適用於相簿檢視或引導頁面</p></div>
  </div>
  <button class="prev" aria-label="上一頁" onclick="const t=this.parentElement.firstElementChild;t.scrollBy({left:-t.clientWidth})">‹</button>
  <button class="next" aria-label="下一頁" onclick="const t=this.parentElement.firstElementChild;t.scrollBy({left:t.clientWidth})">›</button>
  <div class="w8-flip-dots"><i class="on"></i><i></i><i></i></div>
</div>
<div class="w8-flip w8-v">
  <div class="w8-flip-track">
    <div class="w8-flip-page w8-orange"><h3>垂直頁面 1</h3><p>上下滑動或點擊上下箭頭切換</p></div>
    <div class="w8-flip-page w8-green"><h3>垂直頁面 2</h3><p>支援觸控縱向吸附捲動</p></div>
    <div class="w8-flip-page w8-red"><h3>垂直頁面 3</h3><p>適用於直式簡報或動態牆</p></div>
  </div>
  <button class="prev" aria-label="上一頁" onclick="const t=this.parentElement.firstElementChild;t.scrollBy({top:-t.clientHeight})">⌃</button>
  <button class="next" aria-label="下一頁" onclick="const t=this.parentElement.firstElementChild;t.scrollBy({top:t.clientHeight})">⌄</button>
</div>`},
  {s:'layout',t:'Modern 應用視窗與分割滑桿（Window & SplitView）',n:'w8-win / w8-split',w:1,h:`<div class="w8-win">
  <div class="w8-titlebar">
    <div class="w8-titlebar-t"><i data-ico="win"></i><span>Windows 8.1 Modern 應用視窗</span></div>
    <div class="w8-win-ctrl">
      <button aria-label="最小化" onclick="const s=this.closest('.w8-win').querySelector('.w8-split');s.style.display=s.style.display==='none'?'flex':'none'">—</button>
      <button aria-label="最大化" onclick="const s=this.closest('.w8-win').querySelector('.w8-split');s.style.display='flex';s.style.height=s.style.height==='360px'?'250px':'360px'">□</button>
      <button class="cls" aria-label="關閉" onclick="const w=this.closest('.w8-win');w.style.opacity='.35';setTimeout(()=>{w.style.opacity='1';toast('已重新啟動應用視窗')},650)"><span data-ico="close"></span></button>
    </div>
  </div>
  <div class="w8-split" style="--split:200px">
    <aside class="w8-split-pane">
      <button class="w8-nav-item" onclick="this.closest('.w8-split').classList.toggle('collapsed')"><i data-ico="menu"></i><span>展開 / 收合導覽</span></button>
      <button class="w8-nav-item on" onclick="const m=this.closest('.w8-split').querySelector('.w8-split-main h2');for(const b of this.parentElement.children)b.classList.remove('on');this.classList.add('on');m.textContent='首頁總覽 — SplitView';m.parentElement.classList.remove('w8-anim-enter');void m.offsetWidth;m.parentElement.classList.add('w8-anim-enter')"><i data-ico="home"></i><span>首頁總覽</span></button>
      <button class="w8-nav-item" onclick="const m=this.closest('.w8-split').querySelector('.w8-split-main h2');for(const b of this.parentElement.children)b.classList.remove('on');this.classList.add('on');m.textContent='收件匣 (3 封未讀訊息)';m.parentElement.classList.remove('w8-anim-enter');void m.offsetWidth;m.parentElement.classList.add('w8-anim-enter')"><i data-ico="mail"></i><span>收件匣 (3)</span></button>
      <button class="w8-nav-item" onclick="const m=this.closest('.w8-split').querySelector('.w8-split-main h2');for(const b of this.parentElement.children)b.classList.remove('on');this.classList.add('on');m.textContent='SkyDrive 雲端同步';m.parentElement.classList.remove('w8-anim-enter');void m.offsetWidth;m.parentElement.classList.add('w8-anim-enter')"><i data-ico="cloud"></i><span>SkyDrive</span></button>
      <button class="w8-nav-item" onclick="const m=this.closest('.w8-split').querySelector('.w8-split-main h2');for(const b of this.parentElement.children)b.classList.remove('on');this.classList.add('on');m.textContent='電腦設定';m.parentElement.classList.remove('w8-anim-enter');void m.offsetWidth;m.parentElement.classList.add('w8-anim-enter')"><i data-ico="settings"></i><span>電腦設定</span></button>
    </aside>
    <div class="w8-split-bar" title="左右拖曳調整窗格寬度" onpointerdown="const s=this.parentElement,rg=s.querySelector('input[type=range]');s.classList.remove('collapsed');s.classList.add('dragging');this.setPointerCapture(event.pointerId);this.onpointermove=e=>{const w=Math.round(Math.max(110,Math.min(e.clientX-s.getBoundingClientRect().left,s.clientWidth*0.75)));s.style.setProperty('--split',w+'px');if(rg&&w<=360){rg.value=w;rg.style.setProperty('--v',(w-110)/250*100+'%');rg.nextElementSibling.value=w+'px'}};this.onpointerup=()=>{s.classList.remove('dragging');this.onpointermove=null}"></div>
    <section class="w8-split-main w8-anim-enter">
      <h2 class="w8-h2" style="margin-bottom:8px">首頁總覽 — SplitView</h2>
      <p class="w8-p" style="margin-bottom:14px">左右拖曳中間的分割滑桿可自由調整側邊欄寬度，或使用下方數值滑桿同步控制。</p>
      <label class="w8-sv" style="max-width:340px">
        <span style="font-size:14px;color:var(--w8-mute)">窗格寬度</span>
        <input class="w8-range w8-fill" type="range" min="110" max="360" value="200" style="--v:36%" oninput="const s=this.closest('.w8-split');s.classList.remove('collapsed');s.style.setProperty('--split',this.value+'px');this.style.setProperty('--v',(this.value-110)/250*100+'%');this.nextElementSibling.value=this.value+'px'">
        <output style="font-size:16px">200px</output>
      </label>
    </section>
  </div>
</div>`},
  {s:'layout',t:'Windows 經典雙向方塊捲動軸（Scrollbar）',n:'w8-scrollbox / w8-sb-v / w8-sb-h',w:1,h:`<div class="w8-scrollbox">
  <div class="w8-scrollview" onscroll="const b=this.parentElement,vt=b.querySelector('.w8-sb-v .w8-sb-thumb'),ht=b.querySelector('.w8-sb-h .w8-sb-thumb');const vr=this.clientHeight/this.scrollHeight,hr=this.clientWidth/this.scrollWidth;vt.style.height=(vr*100)+'%';vt.style.top=(this.scrollTop/this.scrollHeight*100)+'%';ht.style.width=(hr*100)+'%';ht.style.left=(this.scrollLeft/this.scrollWidth*100)+'%'">
    <div style="width:155%;min-height:340px">
      <h2 class="w8-h2" style="margin-bottom:8px">Windows 雙向捲動視窗</h2>
      <p class="w8-p" style="margin-bottom:14px">支援垂直與水平雙向捲軸：可直接拖曳方塊滑塊、點擊軌道空白處跳轉，或點擊上下左右小三角按鈕微調捲動位置。</p>
      <div style="display:flex;gap:8px;margin-bottom:14px">
        <span class="w8-tag">Windows 8</span>
        <span class="w8-tag w8-teal">Windows 8.1</span>
        <span class="w8-tag w8-green">Modern UI</span>
        <span class="w8-tag w8-orange">Desktop</span>
      </div>
      <p class="w8-p" style="max-width:70ch">寬幅內容延伸區：向右拖曳底部的水平捲動滑塊，或點擊左右三角鈕檢視完整橫向版面。</p>
    </div>
  </div>
  <div class="w8-sb-v">
    <button class="w8-sb-btn" aria-label="向上捲動" onclick="this.closest('.w8-scrollbox').firstElementChild.scrollBy({top:-56,behavior:'smooth'})">▲</button>
    <div class="w8-sb-track" onclick="if(event.target===this){const v=this.closest('.w8-scrollbox').firstElementChild,r=this.getBoundingClientRect();v.scrollTo({top:(event.clientY-r.top)/r.height*v.scrollHeight-v.clientHeight/2,behavior:'smooth'})}"><div class="w8-sb-thumb" onpointerdown="const v=this.closest('.w8-scrollbox').firstElementChild,tr=this.parentElement,sy=event.clientY,st=v.scrollTop;this.classList.add('on');this.setPointerCapture(event.pointerId);this.onpointermove=e=>{v.scrollTop=st+(e.clientY-sy)/tr.clientHeight*v.scrollHeight};this.onpointerup=()=>{this.classList.remove('on');this.onpointermove=null}"></div></div>
    <button class="w8-sb-btn" aria-label="向下捲動" onclick="this.closest('.w8-scrollbox').firstElementChild.scrollBy({top:56,behavior:'smooth'})">▼</button>
  </div>
  <div class="w8-sb-h">
    <button class="w8-sb-btn" aria-label="向左捲動" onclick="this.closest('.w8-scrollbox').firstElementChild.scrollBy({left:-72,behavior:'smooth'})">◀</button>
    <div class="w8-sb-track" onclick="if(event.target===this){const v=this.closest('.w8-scrollbox').firstElementChild,r=this.getBoundingClientRect();v.scrollTo({left:(event.clientX-r.left)/r.width*v.scrollWidth-v.clientWidth/2,behavior:'smooth'})}"><div class="w8-sb-thumb" onpointerdown="const v=this.closest('.w8-scrollbox').firstElementChild,tr=this.parentElement,sx=event.clientX,sl=v.scrollLeft;this.classList.add('on');this.setPointerCapture(event.pointerId);this.onpointermove=e=>{v.scrollLeft=sl+(e.clientX-sx)/tr.clientWidth*v.scrollWidth};this.onpointerup=()=>{this.classList.remove('on');this.onpointermove=null}"></div></div>
    <button class="w8-sb-btn" aria-label="向右捲動" onclick="this.closest('.w8-scrollbox').firstElementChild.scrollBy({left:72,behavior:'smooth'})">▶</button>
  </div>
  <div class="w8-sb-corner"></div>
</div>`},

  /* 五、滑桿與 Win8.1 系統音量控制 */
  {s:'sliders',t:'Win8.1 系統音量調節滑桿（白色方框面板）',n:'w81-vol-box / w81-vol-v',h:`<div class="w81-vol-box">
  <div class="w81-vol-hd"><span>揚聲器 (Realtek High Definition Audio)</span><span>系統音量</span></div>
  <div class="w81-vol-row">
    <button aria-label="靜音" onclick="const r=this.nextElementSibling,o=r.nextElementSibling;if(+r.value>0){r.dataset.prev=r.value;r.value=0}else{r.value=r.dataset.prev||65}const v=+r.value;this.innerHTML=ico(v===0?'mute':'vol');r.style.setProperty('--v',v+'%');o.value=v"><span data-ico="vol"></span></button>
    <input class="w8-range" type="range" value="65" style="--v:65%" oninput="const v=+this.value;this.style.setProperty('--v',v+'%');this.nextElementSibling.value=v;this.previousElementSibling.innerHTML=ico(v===0?'mute':'vol')">
    <output>65</output>
  </div>
</div>
<div style="display:flex;gap:14px;align-items:stretch;width:100%">
  <div class="w81-vol-v">
    <output>65</output>
    <div class="w8-vwrap"><input class="w8-range" type="range" value="65" style="--v:65%" oninput="const v=+this.value;this.style.setProperty('--v',v+'%');const p=this.closest('.w81-vol-v');p.firstElementChild.value=v;p.lastElementChild.innerHTML=ico(v===0?'mute':'vol')"></div>
    <button aria-label="靜音" onclick="const p=this.parentElement,r=p.querySelector('input'),o=p.firstElementChild;if(+r.value>0){r.dataset.prev=r.value;r.value=0}else{r.value=r.dataset.prev||65}const v=+r.value;this.innerHTML=ico(v===0?'mute':'vol');r.style.setProperty('--v',v+'%');o.value=v"><span data-ico="vol"></span></button>
  </div>
  <div class="w81-vol-box" style="flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center">
    <div class="w81-vol-hd"><span>媒體播放音量</span><span>80%</span></div>
    <div class="w81-vol-row">
      <button aria-label="靜音" onclick="const r=this.nextElementSibling,o=r.nextElementSibling;if(+r.value>0){r.dataset.prev=r.value;r.value=0}else{r.value=r.dataset.prev||80}const v=+r.value;this.innerHTML=ico(v===0?'mute':'music');r.style.setProperty('--v',v+'%');o.value=v;this.closest('.w81-vol-box').querySelector('.w81-vol-hd span:last-child').textContent=v+'%'"><span data-ico="music"></span></button>
      <input class="w8-range" type="range" value="80" style="--v:80%" oninput="const v=+this.value;this.style.setProperty('--v',v+'%');this.nextElementSibling.value=v;this.previousElementSibling.innerHTML=ico(v===0?'mute':'music');this.closest('.w81-vol-box').querySelector('.w81-vol-hd span:last-child').textContent=v+'%'">
      <output>80</output>
    </div>
  </div>
</div>`},
  {s:'sliders',t:'標準滑桿變化（基本、填色、粗軌、色相）',n:'w8-range / w8-fill / w8-thick / w8-hue',h:`<input class="w8-range" type="range" value="40">
<input class="w8-range w8-fill" type="range" value="60" style="--v:60%" oninput="this.style.setProperty('--v',this.value+'%')">
<input class="w8-range w8-fill w8-thick" type="range" value="30" style="--v:30%" oninput="this.style.setProperty('--v',this.value+'%')">
<input class="w8-range w8-hue" type="range" max="360" value="200">
<input class="w8-range" type="range" value="60" disabled>`},
  {s:'sliders',t:'數值顯示、刻度與垂直滑桿',n:'w8-sv / w8-ticks / w8-vwrap',h:`<label class="w8-sv"><span data-ico="music"></span>
  <input class="w8-range w8-fill" type="range" value="40" style="--v:40%" oninput="this.style.setProperty('--v',this.value+'%');this.nextElementSibling.value=this.value">
  <output>40</output>
</label>
<div class="w8-ticks">
  <input class="w8-range w8-fill" type="range" min="0" max="4" step="1" value="2" style="--v:50%" oninput="this.style.setProperty('--v',this.value/this.max*100+'%')">
  <div><i></i><i></i><i></i><i></i><i></i></div>
</div>
<div style="display:flex;gap:18px;padding-top:4px">
  <div class="w8-vwrap"><input class="w8-range w8-fill" type="range" value="40" style="--v:40%" oninput="this.style.setProperty('--v',this.value+'%')"></div>
  <div class="w8-vwrap"><input class="w8-range w8-fill" type="range" value="75" style="--v:75%" oninput="this.style.setProperty('--v',this.value+'%')"></div>
  <div class="w8-vwrap"><input class="w8-range" type="range" value="25"></div>
</div>`},

  /* 六、表單、選擇器與個人化色盤 */
  {s:'forms',t:'Win8 三欄式日期與時間選擇器（DatePicker / TimePicker）',n:'w8-picker',h:`<div class="w8-picker" aria-label="日期選擇器">
  <select><option>2026 年</option><option>2025 年</option><option>2024 年</option></select>
  <select><option>11 月</option><option>12 月</option><option>1 月</option></select>
  <select><option>19 日</option><option>20 日</option><option>21 日</option></select>
</div>
<div class="w8-picker" aria-label="時間選擇器">
  <select><option>05</option><option>06</option><option>07</option><option>08</option></select>
  <select><option>30</option><option>45</option><option>00</option><option>15</option></select>
  <select><option>下午</option><option>上午</option></select>
</div>`},
  {s:'forms',t:'AutoSuggestBox 自動完成搜尋框',n:'w8-suggest',h:`<div class="w8-suggest" onfocusout="setTimeout(()=>this.classList.remove('open'),160)">
  <div class="w8-search">
    <input placeholder="輸入關鍵字（如：設定、郵件、天氣）" onfocus="this.closest('.w8-suggest').classList.add('open')" oninput="const q=this.value.trim().toLowerCase(),box=this.closest('.w8-suggest');box.classList.add('open');box.querySelectorAll('li').forEach(li=>li.style.display=li.textContent.toLowerCase().includes(q)?'':'none')">
    <button aria-label="搜尋"><span data-ico="search"></span></button>
  </div>
  <ul class="w8-suggest-list" onclick="const li=event.target.closest('li');if(!li)return;const box=this.parentElement;box.querySelector('input').value=li.textContent;box.classList.remove('open');toast('選取：'+li.textContent)">
    <li>電腦設定 (PC Settings)</li>
    <li>郵件與行事曆 (Mail & Calendar)</li>
    <li>天氣預報 (MSN Weather)</li>
    <li>Windows 市集 (Windows Store)</li>
    <li>SkyDrive 雲端同步</li>
  </ul>
</div>`},
  {s:'forms',t:'個人化雙排色盤選擇器（Color Picker）',n:'w8-palette',h:`<div class="w8-palette" onclick="const b=event.target.closest('button');if(!b)return;for(const x of this.children)x.classList.remove('on');b.classList.add('on');document.documentElement.style.setProperty('--w8-accent',b.dataset.c);toast('已套用主題輔色')">
  <button class="on" data-c="#2d89ef" style="background:#2d89ef" aria-label="經典藍"></button>
  <button data-c="#00a300" style="background:#00a300" aria-label="市集綠"></button>
  <button data-c="#da532c" style="background:#da532c" aria-label="活力橘"></button>
  <button data-c="#b91d47" style="background:#b91d47" aria-label="洋紅"></button>
  <button data-c="#7e3878" style="background:#7e3878" aria-label="深紫"></button>
  <button data-c="#00aba9" style="background:#00aba9" aria-label="青綠"></button>
  <button data-c="#ff0097" style="background:#ff0097" aria-label="亮粉"></button>
  <button data-c="#99b433" style="background:#99b433" aria-label="萊姆綠"></button>
  <button data-c="#1e7145" style="background:#1e7145" aria-label="森林綠"></button>
  <button data-c="#2b5797" style="background:#2b5797" aria-label="深海藍"></button>
  <button data-c="#603cba" style="background:#603cba" aria-label="靛紫"></button>
  <button data-c="#e3a21a" style="background:#e3a21a" aria-label="琥珀黃"></button>
</div>`},
  {s:'forms',t:'按鈕、評分與切換開關（Button / Rating / Toggle）',n:'w8-btn / w8-rating / w8-check / w8-toggle',h:`<button class="w8-btn">一般</button>
<button class="w8-btn w8-primary">主要</button>
<button class="w8-btn" disabled>停用</button>
<span class="w8-rating" onclick="const t=event.target.closest('i');if(t)for(const s of this.children)s.classList.toggle('on',s===t||!!(s.compareDocumentPosition(t)&4))">
  <i class="on" data-ico="star"></i><i class="on" data-ico="star"></i><i class="on" data-ico="star"></i><i data-ico="star"></i><i data-ico="star"></i>
</span>
<label class="w8-check"><input type="checkbox" checked><span></span>核取方塊</label>
<label class="w8-check w8-radio"><input type="radio" name="r" checked><span></span>單選</label>
<label class="w8-toggle"><input type="checkbox" checked><span></span>Wi-Fi</label>`},

  /* 七、行事曆月曆、人脈與媒體控制 */
  {s:'data',t:'Modern 行事曆與月曆 UI/UX（支援年月語意縮放與日程時間軸）',n:'w8-cal',w:1,h:`<div class="w8-cal" data-y="2026" data-m="10" data-sel="2026-11-19">
  <div class="w8-cal-main">
    <div class="w8-cal-hd">
      <button class="w8-cal-title" title="點擊切換年份月份總覽（語意縮放）" onclick="this.closest('.w8-cal-main').classList.toggle('zoomed')">2026 年 11 月 ▾</button>
      <div class="w8-cal-nav">
        <button aria-label="今天" title="回到今天" onclick="calNav(this,0)">•</button>
        <button aria-label="上個月" onclick="calNav(this,-1)">‹</button>
        <button aria-label="下個月" onclick="calNav(this,1)">›</button>
      </div>
    </div>
    <div class="w8-cal-wk"><span>日</span><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span></div>
    <div class="w8-cal-grid"></div>
    <div class="w8-cal-months"></div>
  </div>
  <aside class="w8-cal-side">
    <div>
      <div style="font-size:12px;color:var(--w8-mute)">所選日期行程</div>
      <h3 class="w8-h2" style="font-size:24px;margin:2px 0 10px">11 月 19 日（星期四）</h3>
      <div class="w8-cal-agenda"></div>
    </div>
    <form class="w8-cal-add" onsubmit="event.preventDefault();calAdd(this)">
      <input placeholder="新增當天行程（如：16:30 設計評審）" required>
      <button class="w8-btn w8-primary" style="min-width:64px">新增</button>
    </form>
  </aside>
</div>`},
  {s:'data',t:'People / Contact Card 人脈聯絡人翻轉方塊',n:'w8-people / w8-person',h:`<div class="w8-people">
  <div class="w8-person" onclick="this.classList.toggle('flip')">
    <div class="w8-person-inner">
      <div class="w8-person-front w8-blue"><i data-ico="user"></i><div><b>陳雅婷</b><small>線上</small></div></div>
      <div class="w8-person-back"><button onclick="event.stopPropagation();pushToast('人脈訊息','已開啟與陳雅婷的對話視窗')"><span data-ico="mail"></span> 傳送訊息</button><button onclick="event.stopPropagation();toast('撥打語音通話')"><span data-ico="phone"></span> 語音通話</button></div>
    </div>
  </div>
  <div class="w8-person" onclick="this.classList.toggle('flip')">
    <div class="w8-person-inner">
      <div class="w8-person-front w8-teal"><i data-ico="user"></i><div><b>林志豪</b><small>會議中</small></div></div>
      <div class="w8-person-back"><button onclick="event.stopPropagation();pushToast('郵件草稿','收件者：林志豪')"><span data-ico="mail"></span> 傳送郵件</button><button onclick="event.stopPropagation();toast('檢視聯絡人卡片')"><span data-ico="win"></span> 個人資料</button></div>
    </div>
  </div>
</div>`},
  {s:'data',t:'Modern 媒體播放控制列（Transport Controls）',n:'w8-media',h:`<div class="w8-media">
  <div class="w8-media-info">
    <div><b>Metro Symphony (Win8 Remix)</b><div style="font-size:12px;color:#a0a0a0">Xbox Music • Modern Soundtrack</div></div>
    <small>01:24 / 03:45</small>
  </div>
  <input class="w8-range w8-fill" type="range" value="38" style="--v:38%" oninput="this.style.setProperty('--v',this.value+'%');const s=Math.round(this.value*2.25);this.previousElementSibling.querySelector('small').textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')+' / 03:45'">
  <div class="w8-media-ctrl">
    <button aria-label="上一首" onclick="toast('上一首曲目')"><span data-ico="prev"></span></button>
    <button class="play" aria-label="播放與暫停" onclick="const on=this.dataset.on=!this.dataset.on;this.innerHTML=ico(on?'pause':'play')"><span data-ico="play"></span></button>
    <button aria-label="下一首" onclick="toast('下一首曲目')"><span data-ico="nextTrack"></span></button>
  </div>
</div>`},
  {s:'data',t:'清單（ListView 支援點擊勾選）',n:'w8-list',h:`<ul class="w8-list">
  <li class="sel" onclick="this.classList.toggle('sel')"><i data-ico="mail"></i><div><b>歡迎使用 Windows 8.1</b><small>點一下切換選取與右上角勾選標記</small></div></li>
  <li onclick="this.classList.toggle('sel')"><i data-ico="user"></i><div><b>新聯絡人</b><small>已同步至人脈應用程式</small></div></li>
  <li onclick="this.classList.toggle('sel')"><i data-ico="music"></i><div><b>Xbox 播放清單</b><small>12 首歌曲</small></div></li>
</ul>`},
  {s:'data',t:'表格、標籤、頁碼與進度指示器',n:'w8-table / w8-tag / w8-pager / w8-bar / w8-ring',h:`<table class="w8-table">
  <tr><th>名稱</th><th>大小</th></tr>
  <tr><td>相片集.zip</td><td>24 MB</td></tr>
  <tr><td>專案簡報.pptx</td><td>8 MB</td></tr>
</table>
<div style="display:flex;gap:6px;flex-wrap:wrap">
  <span class="w8-tag">預設</span>
  <span class="w8-tag w8-green">已安裝</span>
  <span class="w8-tag w8-red">重要</span>
  <nav class="w8-pager" onclick="const b=event.target.closest('button');if(!b)return;const bs=[...this.querySelectorAll('button')];const nums=bs.slice(1,-1);let idx=nums.findIndex(x=>x.classList.contains('on'));if(b===bs[0])idx=Math.max(0,idx-1);else if(b===bs[bs.length-1])idx=Math.min(nums.length-1,idx+1);else idx=nums.indexOf(b);nums.forEach((x,i)=>x.classList.toggle('on',i===idx))">
    <button aria-label="上一頁">‹</button><button class="on">1</button><button>2</button><button>3</button><button aria-label="下一頁">›</button>
  </nav>
</div>
<div style="display:flex;align-items:center;gap:10px;width:100%">
  <div class="w8-bar" style="flex:1"><i style="width:65%"></i></div>
  <button class="w8-btn" style="min-width:auto;padding:2px 8px;font-size:12px" onclick="const i=this.previousElementSibling.firstElementChild;const n=(parseInt(i.style.width)+20)%120;i.style.width=n+'%'">+20%</button>
</div>
<div style="display:flex;align-items:center;gap:16px;width:100%">
  <div class="w8-ring"><i></i><i></i><i></i><i></i><i></i></div>
  <div class="w8-dots" style="flex:1"><i></i><i></i><i></i><i></i><i></i></div>
</div>`},

  /* 八、系統安全、工作列、檔案選擇器與市集 */
  {s:'system',t:'Windows 8.1 登入畫面與圖片密碼（Login & Picture Password）',n:'w8-login',h:`<div class="w8-login">
  <div class="w8-login-avatar"><span data-ico="user"></span></div>
  <div style="font:200 26px/1.2 var(--w8-font)">使用者帳戶 (Microsoft Account)</div>
  <form class="w8-login-box" onsubmit="event.preventDefault();pushToast('登入成功','歡迎回來！正在載入開始畫面')">
    <input type="password" placeholder="密碼" required>
    <button aria-label="登入"><span data-ico="next"></span></button>
  </form>
  <div class="w8-picpass" onclick="const r=this.getBoundingClientRect(),d=document.createElement('span');d.className='w8-pic-dot';d.style.left=(event.clientX-r.left)+'px';d.style.top=(event.clientY-r.top)+'px';this.append(d);if(this.querySelectorAll('.w8-pic-dot').length>=3){pushToast('圖片密碼驗證通過','已完成 3 點手勢驗證');setTimeout(()=>this.querySelectorAll('.w8-pic-dot').forEach(x=>x.remove()),500)}">
    <span style="font-size:13px;opacity:.9">在畫面上依序點擊 3 個手勢點解鎖</span>
  </div>
  <button class="w8-btn" style="background:rgba(0,0,0,.25);border-color:rgba(255,255,255,.6);color:#fff;font-size:13px" onclick="const l=this.closest('.w8-login');const p=l.classList.toggle('pic');this.textContent=p?'切換為文字密碼':'切換為圖片密碼'">切換為圖片密碼</button>
</div>`},
  {s:'system',t:'Windows 8.1 桌面工作列與開始按鈕（Taskbar）',n:'w8-taskbar',w:1,h:`<div class="w8-taskbar">
  <div class="w8-tb-left">
    <button class="w8-tb-start" aria-label="開始" title="開始 (Win)" onclick="window.scrollTo({top:0,behavior:'smooth'});toast('切換至 Windows 8.1 開始畫面')"><span data-ico="win"></span></button>
    <button class="w8-tb-app run on" title="Internet Explorer 11" onclick="for(const b of this.parentElement.querySelectorAll('.w8-tb-app'))b.classList.remove('on');this.classList.add('on')"><span data-ico="globe"></span></button>
    <button class="w8-tb-app run" title="檔案總管" onclick="for(const b of this.parentElement.querySelectorAll('.w8-tb-app'))b.classList.remove('on');this.classList.add('on')"><span data-ico="folder"></span></button>
    <button class="w8-tb-app" title="Windows 市集" onclick="this.classList.add('run');for(const b of this.parentElement.querySelectorAll('.w8-tb-app'))b.classList.remove('on');this.classList.add('on')"><span data-ico="store"></span></button>
    <button class="w8-tb-app" title="郵件" onclick="this.classList.add('run');for(const b of this.parentElement.querySelectorAll('.w8-tb-app'))b.classList.remove('on');this.classList.add('on')"><span data-ico="mail"></span></button>
  </div>
  <div class="w8-tb-tray">
    <span title="已連線至 Wi-Fi" data-ico="wifi"></span>
    <span title="喇叭：65%" data-ico="vol"></span>
    <span title="電池電力 92%" data-ico="battery"></span>
    <div class="w8-tb-clock" onclick="toggleCharms()">
      <div>17:55</div>
      <div style="font-size:11px;opacity:.85">2026/11/19</div>
    </div>
  </div>
</div>`},
  {s:'system',t:'Modern 檔案選擇器（FileOpenPicker）',n:'w8-filepicker',h:`<div class="w8-filepicker">
  <div class="w8-fp-top">
    <span>SkyDrive ▾ &nbsp;›&nbsp; 文件</span>
    <span style="opacity:.8">多選檔案</span>
  </div>
  <div class="w8-fp-grid">
    <button type="button" class="w8-fp-item sel" onclick="this.classList.toggle('sel')"><i data-ico="doc"></i><b>專案規格書.docx</b><small>1.4 MB</small></button>
    <button type="button" class="w8-fp-item" onclick="this.classList.toggle('sel')"><i data-ico="doc"></i><b>季度報表.xlsx</b><small>820 KB</small></button>
    <button type="button" class="w8-fp-item" onclick="this.classList.toggle('sel')"><i data-ico="camera"></i><b>鎖定桌布.png</b><small>3.2 MB</small></button>
    <button type="button" class="w8-fp-item" onclick="this.classList.toggle('sel')"><i data-ico="folder"></i><b>設計素材</b><small>資料夾</small></button>
  </div>
  <div class="w8-fp-bot">
    <small style="color:var(--w8-mute)">點擊方塊可複選檔案</small>
    <div style="display:flex;gap:8px">
      <button class="w8-btn w8-primary" onclick="const n=this.closest('.w8-filepicker').querySelectorAll('.sel').length;pushToast('FileOpenPicker','已開啟 '+n+' 個選取項目')">開啟</button>
      <button class="w8-btn" onclick="toast('已取消選取')">取消</button>
    </div>
  </div>
</div>`},
  {s:'system',t:'Wi-Fi 無線網路與飛行模式側欄面板（Network Flyout）',n:'w8-net',h:`<div class="w8-net">
  <div style="display:flex;justify-content:space-between;align-items:center">
    <b style="font-weight:300;font-size:20px">網路</b>
    <label class="w8-toggle" style="color:#fff;font-size:13px"><input type="checkbox" onchange="pushToast('網路設定',this.checked?'已開啟飛行模式':'已關閉飛行模式')"><span></span>飛行模式</label>
  </div>
  <div class="w8-net-row on" onclick="for(const r of this.parentElement.querySelectorAll('.w8-net-row'))r.classList.remove('on');this.classList.add('on')">
    <div><b>Office_5G_Mesh</b><div style="font-size:12px;opacity:.9">已連線 • 安全性 WPA2</div></div>
    <span data-ico="wifi"></span>
  </div>
  <div class="w8-net-row" onclick="for(const r of this.parentElement.querySelectorAll('.w8-net-row'))r.classList.remove('on');this.classList.add('on');pushToast('Wi-Fi 連線','已連線至 Surface_Hotspot')">
    <div><b>Surface_Hotspot</b><div style="font-size:12px;opacity:.7">可用網路</div></div>
    <span data-ico="wifi"></span>
  </div>
</div>`},
  {s:'system',t:'UAC 使用者帳戶控制、電源選單與快捷鍵指南',n:'w8-uac / w8-kbd-grid',h:`<div class="w8-uac">
  <div class="w8-uac-hd">
    <div class="w8-uac-shield"><span data-ico="shield"></span></div>
    <div><b>使用者帳戶控制 (UAC)</b><div style="font-size:13px;color:var(--w8-mute)">您要允許下列程式變更這部電腦嗎？</div></div>
  </div>
  <div style="display:flex;gap:8px;justify-content:flex-end">
    <button class="w8-btn w8-primary" onclick="pushToast('UAC 權限','已授權系統管理員權限')">是(Y)</button>
    <button class="w8-btn" onclick="toast('已拒絕變更')">否(N)</button>
  </div>
</div>
<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
  <span style="font-size:13px;color:var(--w8-mute)">電源選項：</span>
  <button class="w8-btn" onclick="toast('系統進入睡眠狀態')">睡眠</button>
  <button class="w8-btn" onclick="toast('正在關機...')">關機</button>
  <button class="w8-btn" onclick="toast('正在重新啟動...')">重新啟動</button>
</div>
<div class="w8-kbd-grid">
  <div class="w8-kbd-item"><span>開啟 Charms</span><kbd class="w8-kbd">Win + C</kbd></div>
  <div class="w8-kbd-item"><span>切換桌面</span><kbd class="w8-kbd">Win + D</kbd></div>
  <div class="w8-kbd-item"><span>應用指令列</span><kbd class="w8-kbd">Win + Z</kbd></div>
  <div class="w8-kbd-item"><span>貼齊分割</span><kbd class="w8-kbd">Win + .</kbd></div>
</div>`},
  {s:'system',t:'Settings Flyout 設定側欄、全寬對話框與快顯功能表',n:'w8-flyout / w8-dialog / w8-menu / w8-tip',h:`<button class="w8-btn w8-primary" onclick="openFlyout()">開啟 Settings Flyout 側欄</button>
<button class="w8-btn" onclick="this.nextElementSibling.showModal()">開啟全寬對話框</button>
<dialog class="w8-dialog">
  <h2>要刪除這個項目嗎？</h2>
  <p>刪除後就無法復原。</p>
  <form method="dialog">
    <button class="w8-btn w8-primary">刪除</button>
    <button class="w8-btn">取消</button>
  </form>
</dialog>
<button class="w8-btn w8-tip" data-tip="Windows 8 方形懸浮提示">滑過顯示提示</button>
<ul class="w8-menu">
  <li onclick="toast('已剪下')">剪下</li>
  <li onclick="toast('已複製')">複製</li>
  <li onclick="toast('已貼上')">貼上</li>
  <li class="w8-sep"></li>
  <li onclick="toast('已全選')">全選</li>
</ul>`},
  {s:'system',t:'Toast 系統通知（內嵌預覽與右上角全域滑入推送）',n:'w8-toast / w8-toast-stack',h:`<div style="display:flex;flex-direction:column;gap:8px;width:100%">
  <div class="w8-toast"><b>新郵件</b><small>你有 3 封未讀郵件</small><button class="w8-toast-x" aria-label="關閉" onclick="this.parentElement.style.opacity='0';this.parentElement.style.transform='translateX(30px)';setTimeout(()=>this.parentElement.style.display='none',180)"><span data-ico="close"></span></button></div>
  <div class="w8-toast w8-green"><b>SkyDrive 已同步</b><small>所有檔案皆為最新狀態</small><button class="w8-toast-x" aria-label="關閉" onclick="this.parentElement.style.opacity='0';this.parentElement.style.transform='translateX(30px)';setTimeout(()=>this.parentElement.style.display='none',180)"><span data-ico="close"></span></button></div>
  <div style="display:flex;gap:8px;flex-wrap:wrap">
    <button class="w8-btn w8-primary" onclick="pushToast('新郵件通知','王小明：專案進度已更新至 SkyDrive')">推送至右上角</button>
    <button class="w8-btn" onclick="this.closest('div').parentElement.querySelectorAll('.w8-toast').forEach(x=>{x.style.display='block';x.style.opacity='1';x.style.transform='none'})">恢復內嵌通知</button>
  </div>
</div>`},
  {s:'system',t:'Windows 8 Store 市集與 PWA 應用組件',n:'w8-store-app / w8-store-cards / w8-pwa-banner',w:1,h:`<div class="w8-store-app">
  <div class="w8-store-logo"><span data-ico="win"></span></div>
  <div class="w8-store-meta">
    <h4>Win8 Metro PWA 套件</h4>
    <div class="sub">Microsoft Corporation • 生產力工具 • 支援離線快取</div>
    <div class="w8-store-stars"><i data-ico="star"></i><i data-ico="star"></i><i data-ico="star"></i><i data-ico="star"></i><i data-ico="star"></i><span>4.9 (2,480 則評分) • 免費</span></div>
  </div>
  <div class="w8-pwa-act">
    <button class="w8-btn w8-green" style="color:#fff;border-color:#00a300" onclick="const b=this;if(b.dataset.s==='1'){pushToast('正在啟動','開啟獨立 PWA 視窗');return}b.disabled=true;b.textContent='正在安裝...';setTimeout(()=>{b.disabled=false;b.dataset.s='1';b.textContent='開啟應用';pushToast('Windows 市集','Win8 Metro PWA 套件已安裝完成')},900)">安裝</button>
    <button class="w8-btn" onclick="pushToast('開始畫面','已將應用釘選至開始畫面')">釘選到開始</button>
  </div>
</div>

<div class="w8-store-cards">
  <button class="w8-store-card" onclick="toast('檢視：天氣動態磚 PWA')">
    <i class="w8-orange" data-ico="sun"></i>
    <div><b>氣象中心</b><small>新聞與天氣 • 4.5 分</small><small>免費 • 已安裝</small></div>
  </button>
  <button class="w8-store-card" onclick="toast('檢視：Xbox 音樂播放器')">
    <i class="w8-purple" data-ico="music"></i>
    <div><b>Xbox 音樂</b><small>音樂與視訊 • 4.9 分</small><small>免費</small></div>
  </button>
  <button class="w8-store-card" onclick="toast('檢視：SkyDrive 雲端硬碟')">
    <i class="w8-blue" data-ico="cloud"></i>
    <div><b>SkyDrive 雲端</b><small>工具程式 • 4.7 分</small><small>免費 • 支援離線</small></div>
  </button>
</div>

<div class="w8-pwa-banner">
  <div class="w8-pwa-icon"><span data-ico="download"></span></div>
  <div class="w8-pwa-info">
    <b>將此網站安裝為 Windows 8.1 應用程式</b>
    <small>支援離線快取、動態磁貼與無邊框獨立視窗模式</small>
  </div>
  <div class="w8-pwa-act">
    <button class="w8-btn w8-primary" onclick="pushToast('PWA 安裝','觸發 beforeinstallprompt 安裝提示')">立即安裝</button>
    <button class="w8-btn" onclick="this.closest('.w8-pwa-banner').style.display='none'">關閉</button>
  </div>
</div>

<div class="w8-pwa-status">
  <span><i class="w8-pwa-dot"></i><b>已連線</b>（Service Worker 離線快取就緒）</span>
  <button class="w8-btn" onclick="const p=this.parentElement;const off=p.classList.toggle('offline');p.querySelector('b').textContent=off?'離線模式':'已連線'">模擬斷線</button>
</div>`,
extra:`/* === 1. manifest.json（Windows 8.1 / PWA 應用程式清單） === */
{
  "name": "Win8 Metro Store App",
  "short_name": "Win8App",
  "start_url": "./index.html",
  "display": "standalone",
  "background_color": "#1d1d1d",
  "theme_color": "#00a300",
  "icons": [
    { "src": "icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "icon-512.png", "sizes": "512x512", "type": "image/png" }
  ]
}

/* === 2. sw.js（Service Worker 離線快取腳本） === */
const CACHE = 'w8-store-v1';
const ASSETS = ['./', './index.html', './win8.css'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request))
  );
});`},
  {s:'system',t:'SVG 向量圖示庫（點擊直接複製對應 SVG 原始碼）',n:'w8-icons / w8-svg',w:1,h:`<div class="w8-icons" onclick="const b=event.target.closest('button');if(b)cp(b.firstElementChild.innerHTML)">
  <button><i data-ico="home"></i><small>首頁</small></button>
  <button><i data-ico="user"></i><small>聯絡人</small></button>
  <button><i data-ico="mail"></i><small>郵件</small></button>
  <button><i data-ico="music"></i><small>音樂</small></button>
  <button><i data-ico="sun"></i><small>天氣</small></button>
  <button><i data-ico="star"></i><small>最愛</small></button>
  <button><i data-ico="settings"></i><small>設定</small></button>
  <button><i data-ico="search"></i><small>搜尋</small></button>
  <button><i data-ico="plus"></i><small>新增</small></button>
  <button><i data-ico="edit"></i><small>編輯</small></button>
  <button><i data-ico="close"></i><small>刪除</small></button>
  <button><i data-ico="check"></i><small>確認</small></button>
  <button><i data-ico="back"></i><small>返回</small></button>
  <button><i data-ico="next"></i><small>前進</small></button>
  <button><i data-ico="refresh"></i><small>重新整理</small></button>
  <button><i data-ico="play"></i><small>播放</small></button>
  <button><i data-ico="pause"></i><small>暫停</small></button>
  <button><i data-ico="vol"></i><small>音量</small></button>
  <button><i data-ico="cloud"></i><small>雲端</small></button>
  <button><i data-ico="chart"></i><small>BI 圖表</small></button>
  <button><i data-ico="more"></i><small>更多 (•••)</small></button>
</div>`}
];

const $=s=>document.querySelector(s),T=$('#t');let tm;
function toast(m){if(!T)return;T.textContent=m;T.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>T.classList.remove('on'),1600)}
function cp(s){const f=()=>{const a=document.createElement('textarea');a.value=s;document.body.append(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove()};
 navigator.clipboard?navigator.clipboard.writeText(s).catch(f):f();toast('已複製到剪貼簿')}

function jumpSec(id,btn){
  if(btn){
    document.querySelectorAll('.gtb-pin').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
  }
  const el=document.getElementById(id);
  if(el)el.scrollIntoView({behavior:'smooth',block:'start'});
}
