window.GUIDE_LOCALES = window.GUIDE_LOCALES || {};

window.GUIDE_LOCALES["zh-TW"] = {
  code: "zh-TW",
  shortLabel: "繁",
  name: "繁體中文",
  pageTitle: "Google AI 權益領取指南",
  brandTitle: "Google AI 權益領取指南",
  metaDescription: "Google AI Pro、Ultra 5x 與 Ultra 20x 訂閱權益領取清單與操作步驟，涵蓋每月 $10–$100 API 贈金、Colab GPU 算力、Flow 影片與商用配樂、NotebookLM、1+5 家庭共享與常用 CLI 指令。",
  ui: {
    nav: {
      claim: "領取步驟",
      compare: "權益對照",
      playbooks: "進階玩法",
      toolkit: "指令與提示詞"
    },
    navAria: "主導覽",
    tierAria: "依訂閱方案篩選",
    catAria: "依工具分類篩選",
    searchPlaceholder: "搜尋權益、步驟、指令或提示詞...",
    searchAria: "搜尋內容",
    searchClearAria: "清除搜尋",
    langAria: "選擇頁面語言",
    langTitle: "切換語言",
    tiers: {
      all: "全部",
      pro: "AI Pro",
      ultra5: "Ultra 5x",
      ultra20: "Ultra 20x"
    },
    cats: {
      all: "全部",
      api: "API / AI Studio",
      compute: "Colab 算力",
      media: "Flow / Genie",
      agent: "多池與 Agent",
      office: "辦公與筆記",
      life: "儲存與生活"
    },
    emptyState: "目前篩選或搜尋條件下沒有符合項目。請清空搜尋詞或切回「全部」方案。",
    footer: "純靜態本機單頁 · 清單進度、語言與主題自動儲存在瀏覽器本機",
    progressFmt: "已完成 {done} / {total} ({pct}%)",
    nextStep: "定位下一步",
    nextUpBadge: "下一步",
    expandAll: "展開全部步驟",
    collapseAll: "收合全部步驟",
    viewSteps: "查看步驟",
    hideSteps: "收合步驟",
    reset: "重設",
    confirmReset: "確認重設？",
    copy: "複製",
    copied: "已複製",
    copyFailed: "複製失敗",
    themeToLight: "切換至淺色主題",
    themeToDark: "切換至深色主題",
    ultraOnlyBadge: "Ultra 專屬",
    verifyLabel: "完成標誌",
    cautionLabel: "注意",
    playbookLabels: {
      tips: "核心玩法",
      pitfalls: "避坑邊界"
    },
    workflowTipPrefix: "要點：",
    sections: {
      compareTitle: "各方案核心權益對照表",
      compareSub: "點擊上方方案可高亮對應欄位",
      rolesTitle: "依使用情境優先領取",
      workflowsTitle: "5 套跨工具協同工作流",
      workflowsSub: "用 Google Drive、CLI 與瀏覽器側欄串聯獨立池，避免單一配額過早耗盡",
      toolPlaybooksTitle: "分工具進階玩法與避坑",
      toolPlaybooksSub: "已領取後怎麼用最划算，以及容易踩空的規則邊界",
      gpuTitle: "Colab 顯示卡選卡參考",
      gpuSub: "費率隨負載浮動，用完務必執行 colab stop",
      promptsTitle: "常用指令與提示詞範本",
      promptsSub: "點擊卡片右上角直接複製"
    }
  },
  claimStages: [
    {
      id: "stage-1",
      title: "階段一：開通當天必領與防扣款（約 10 分鐘）",
      items: [
        {
          id: "chk-benefits-audit",
          title: "核對帳號地區的生活與硬體福利",
          summary: "不同國家/地區、試用期與正式期開放項目差異很大，先確認已亮起的權益。",
          effort: "1 分鐘",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "開啟 Google One 福利頁", url: "https://one.google.com/benefits" },
          steps: [
            { action: "登入福利總覽頁", detail: "用開通會員的主 Gmail 帳號開啟 one.google.com/benefits。" },
            { action: "逐項點擊啟用", detail: "核對並啟用頁面已亮起的權益：YouTube Premium、Google Health Premium、Google Home Premium 與 Google Store 10% 回饋。" }
          ],
          verify: "頁面中符合你所在地區的福利卡片狀態已變為已啟用或已綁定。",
          caution: "免費試用期通常不觸發 Store 10% 硬體回饋，部分地區福利頁只列核心 AI 項目。"
        },
        {
          id: "chk-api-credits",
          title: "領取每月 $10 / $40 / $100 API 贈金並綁定結算",
          summary: "不主動領取並綁定結算帳號不會入帳；每筆 12 個月有效且僅限主帳號。",
          effort: "3 分鐘",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "開啟 Developer Benefits", url: "https://me.developers.google.com/benefits" },
          steps: [
            { action: "進入領取入口", detail: "開啟 aistudio.google.com（左下角 Claim free API credits）或 me.developers.google.com/benefits（加入計畫 → 福利 → 進階）。" },
            { action: "綁定 Cloud Billing 並預儲啟用", detail: "建立或選擇結算帳號，點 Redeem and Continue 並勾選「始終使用此結算帳號 / Auto-apply future credits」。" },
            { action: "給專案綁結算並妥善存 Key", detail: "在 aistudio.google.com/api-keys 為專案設定結算，隨後把 Key 存入本機 600 權限檔案。", cmd: "mkdir -p ~/.config/video-gen && printf 'GEMINI_API_KEY=你的Key\\n' > ~/.config/video-gen/.env && chmod 600 ~/.config/video-gen/.env" }
          ],
          verify: "Cloud Billing 贈金頁顯示 Google Developer Program benefit 且狀態為可用。",
          caution: "新開 Prepay 預付帳號需先儲值至少 $5 保持正餘額；自付餘額歸零會暫停服務。"
        },
        {
          id: "chk-billing-cap",
          title: "鎖死 Cloud 預算告警並關閉 Auto-reload",
          summary: "防止腳本無窮迴圈或高解析度影片 API 呼叫耗盡贈金後反扣信用卡。",
          effort: "2 分鐘",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "開啟 Cloud Billing", url: "https://console.cloud.google.com/billing" },
          steps: [
            { action: "關閉自動儲值", detail: "在 Google Cloud 結算設定中確認關閉「Auto-reload（自動儲值）」。" },
            { action: "設定月度預算門檻", detail: "進入 Budgets & alerts，依當月贈金額度（$10/$40/$100）設定預算告警線。" }
          ],
          verify: "Billing 面板已顯示生效的月度預算告警，且 Auto-reload 處於關閉狀態。"
        },
        {
          id: "chk-family-share",
          title: "手動開啟 5TB / 20TB / 30TB 1+5 家庭共享",
          summary: "雲端空間不會自動共享給家人，必須管理員手動開啟（最多邀請 5 名成員）。",
          effort: "2 分鐘",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "開啟 Google One 設定", url: "https://one.google.com/settings" },
          steps: [
            { action: "開啟家庭共享開關", detail: "主帳號開啟 one.google.com/settings，展開「管理家庭設定」，開啟「與家人共享 Google One」。" },
            { action: "邀請家庭成員", detail: "傳送最多 5 個邀請名額（含主帳號共 6 人，各自相片、郵件與檔案隱私隔離）。" }
          ],
          verify: "家庭設定頁顯示共享已開啟，成員列表可看到受邀成員已加入。",
          caution: "API 贈金、Colab CU 與 Pro 的 YouTube Lite 僅主帳號獨享；家人用 AI 功能需年滿 18 歲。"
        },
        {
          id: "chk-flow-music",
          title: "單獨登入啟用 Flow Music Plus 商用配樂池",
          summary: "與 Flow 影片點數完全分開結算（10,000–30,000 點/月），Lyria 3.5 內建商用授權。",
          effort: "1 分鐘",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "開啟 Flow Music", url: "https://flowmusic.app" },
          steps: [
            { action: "登入啟用獨立配樂池", detail: "造訪 flowmusic.app（或 flowmusic.google），點右上角 Log in 登入訂閱主帳號。" },
            { action: "測試生成與匯出", detail: "生成一段樣曲後點底部「... → Download」，確認可下載 MP3/WAV。" }
          ],
          verify: "右上角頭像面板顯示 Flow Music Plus 已啟用及當月音樂點數餘額。"
        },
        {
          id: "chk-connectors",
          title: "打通 Chrome Gemini 側欄 Connected Apps",
          summary: "未授權關聯應用時，瀏覽器側欄無法讀取你的 Gmail、Drive、YouTube 和相簿。",
          effort: "1 分鐘",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "開啟 Connected Apps", url: "https://gemini.google.com/customize/connectors" },
          steps: [
            { action: "依序授權四項關聯", detail: "在正式版 Chrome（非無痕模式）開啟連結設定頁，點擊 Google Workspace、搜尋、YouTube 與相簿右側「+」。" },
            { action: "新分頁實測連通", detail: "按 Ctrl+G（Mac）/ Alt+G（Win）叫出側欄，問「我最近一封帶附件郵件的標題是什麼」。" }
          ],
          verify: "側欄能準確報出你信箱裡的真實郵件標題。"
        },
        {
          id: "chk-tasks-remote",
          title: "開啟 Gemini Tasks 遠端雲端電腦連網權限",
          summary: "內建 2 核心 8G Debian 12 美國出口沙箱，可跑臨時腳本與多子代理並行調研。",
          effort: "1 分鐘",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "開啟 Gemini 設定", url: "https://gemini.google.com/" },
          steps: [
            { action: "開啟 Task settings", detail: "登入 gemini.google.com，點擊左下角「設定」→「Task settings」。" },
            { action: "開啟遠端電腦連網", detail: "開啟「Network access for remote computer」，回到對話切至 Task 模式即可執行指令或調研。" }
          ],
          verify: "Task 模式下可以讓它執行連網檢索並輸出到 Google Docs。"
        }
      ]
    },
    {
      id: "stage-2",
      title: "階段二：核心開發與創作工具鏈設定",
      items: [
        {
          id: "chk-colab-cli",
          title: "核對 Colab 算力並設定 google-colab-cli",
          summary: "Pro 200 / Ultra 1,000–2,000 CU/月；讓終端與 Agent 直接借卡、跑任務、自動關機。",
          effort: "5 分鐘",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "開啟 Google Colab", url: "https://colab.research.google.com/" },
          steps: [
            { action: "網頁核對 CU 餘額", detail: "登入 colab.research.google.com，右上角連線箭頭 → View resources 確認本月 CU 已入帳。" },
            { action: "安裝並完成全權限 OAuth 授權", detail: "安裝 CLI 後執行 usage，授權頁必須「全選」drive.file、Colab、Cloud 與信箱權限防 401。", cmd: "uv tool install google-colab-cli && colab usage" },
            { action: "T4 冒煙試跑與檢查殘留", detail: "用低費率 T4 跑通一次驗證腳本並檢查無遺留工作階段。", cmd: "colab run --gpu T4 check_gpu.py && colab sessions" }
          ],
          verify: "colab usage 能正常傳回剩餘單元，且 colab sessions 列表為空。"
        },
        {
          id: "chk-colab-safety",
          title: "設定 Colab 防燒卡規則與逾時停機保險絲",
          summary: "開機發呆照樣按小時計扣 CU，且扣費顯示有 10–30 分鐘延遲。",
          effort: "3 分鐘",
          tiers: ["pro", "ultra5", "ultra20"],
          steps: [
            { action: "寫入 7 條防燒卡鐵律", detail: "把指令頁第 4 條「Colab 扣費鐵律」寫入 Agent 規則檔（先查 usage、A100/G4/H100 先問、禁買單元）。" },
            { action: "長任務改背景程序 + 本機兜底", detail: ">30 分鐘任務在遠端用 start_new_session=True 跑並寫 DONE 標記，本機 30–45s 短輪詢 + try/finally 兜底 stop。" },
            { action: "搶卡設間隔並錯峰", detail: "腳本加 30s 間隔並在錯峰時段（台北時間 6–11 點 / 14–20 點）執行，嚴禁短時間狂刷。" }
          ],
          verify: "Agent 執行重任務前會先報餘額與型號，任務結束後自動執行 colab stop。"
        },
        {
          id: "chk-agy-orchestrator",
          title: "設定 Antigravity CLI 與規劃/執行分流",
          summary: "Antigravity 與 Gemini App、AI Studio 分屬不同獨立池，分流可大幅拉長週配額。",
          effort: "3 分鐘",
          tiers: ["pro", "ultra5", "ultra20"],
          steps: [
            { action: "檢查分組餘額與模型", detail: "終端執行 agy 後敲 /usage 核對 Gemini 組與 Claude/GPT 組餘量，用指令查可用模型。", cmd: "agy models" },
            { action: "開啟 Orchestrator 分流", detail: "桌面端 Settings > Models > Orchestrator Settings 開啟分流：強模型做規劃，快省模型改程式碼。" },
            { action: "精簡全域規則與按需技能", detail: "全域規則壓在一屏內，複雜流程拆到 /skills 按需載入，長任務及時 /compact。" }
          ],
          verify: "/usage 能查看雙分組額度，桌面端 Orchestrator 開關處於啟用狀態。"
        },
        {
          id: "chk-drive-bus",
          title: "打通 Google Drive 共享匯流排與 gws CLI",
          summary: "把讀百頁 PDF、審長片丟給 AI Studio / Gemini App，方案落盤 Drive 後由 Antigravity 寫程式。",
          effort: "4 分鐘",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "查看 gws CLI 倉庫", url: "https://github.com/googleworkspace/cli" },
          steps: [
            { action: "建立 Drive 雙向同步目錄", detail: "將程式碼庫、規範和進度文件同步進 Google Drive（Mac 也可用 Gemini 桌面端 Work 模式直讀本機）。" },
            { action: "依池分工協作", detail: "調研與審片放 AI Studio 每日池，程式碼改動與單元測試放 Antigravity，兩邊各自落盤交接。" }
          ],
          verify: "Gemini App 與 Antigravity 均能讀取同一份 Drive 方案檔案。",
          caution: "Drive 不是 Git，不要讓兩個用戶端同時寫入同一個檔案。"
        },
        {
          id: "chk-notebook-extensions",
          title: "安裝 NotebookLM 擷取外掛並建首本知識庫",
          summary: "單本支援 300–600 來源，搭配擴充功能 3 分鐘灌滿研報與 YouTube 播放清單。",
          effort: "3 分鐘",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "開啟 NotebookLM", url: "https://notebooklm.google.com/" },
          steps: [
            { action: "安裝批次擷取擴充功能", detail: "在 Chrome 安裝 NotebookLM Web Importer、YouTube to NotebookLM 或 NotebookLM Tools。" },
            { action: "灌入一手來源並抽事實", detail: "集中匯入 20–80 份高訊噪比來源，用指令頁「事實萃取」提示詞生成帶引用編號的證據表。" }
          ],
          verify: "Notebook 內成功匯入多篇網頁/影片，並生成一條帶可點擊引用的回答或 Podcast。"
        },
        {
          id: "chk-flow-pipeline",
          title: "跑通 Flow Ingredients 鎖角與 Scenebuilder 續拍",
          summary: "先用不扣點的 Nano Banana 2 鎖好角色標準臉，360p 試動作後再升 1080p/4K。",
          effort: "5 分鐘",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "開啟 Google Flow", url: "https://flow.google.com/" },
          steps: [
            { action: "製作三視圖標準臉", detail: "在 Flow 內用 Nano Banana 2 生成正/側/全身定妝圖存入 Ingredients（每次換景從原圖重傳）。" },
            { action: "360p 試鏡並核對 15 秒設定", detail: "掛載參考影片時確認底部顯示「15 秒」與扣點數再生成，避免誤選 8 秒純圖槽。" },
            { action: "續接或切鏡後免費升清", detail: "同景用 Extend、切鏡用 Jump To，滿意後再點 1080p（≤10s 免費）或 Ultra 4K。" }
          ],
          verify: "成功出片一條角色一致的 360p 試拍短片並匯出高畫質成品。"
        },
        {
          id: "chk-workspace-replace",
          title: "設定 Scheduled 晨間簡報並啟用 Meet / Calendar",
          summary: "用內建 Workspace 權益替代第三方付費會議與預約工具。",
          effort: "3 分鐘",
          tiers: ["pro", "ultra5", "ultra20"],
          steps: [
            { action: "新建每日 7:30 晨間簡報", detail: "在 gemini.google.com 左側「Scheduled」填入指令頁晨間簡報範本，彙整未讀郵件與當日行事曆。" },
            { action: "啟用 Meet 24h 與 Calendar 多預約頁", detail: "測試 Google Meet 雲端錄影與 Take notes for me，在 Google Calendar 新建對外預約連結。" }
          ],
          verify: "Scheduled 列表已顯示啟用的定時任務，Calendar 預約頁連結可正常開啟。"
        }
      ]
    },
    {
      id: "stage-3",
      title: "階段三：每月巡檢與防過期",
      items: [
        {
          id: "chk-monthly-billing",
          title: "每月核對 Cloud 贈金批次與 Prepay 餘額",
          summary: "確認當月 $10 / $40 / $100 贈金已自動入帳，且自付餘額大於 $0。",
          effort: "月檢",
          tiers: ["pro", "ultra5", "ultra20"],
          steps: [
            { action: "檢查贈金明細", detail: "登入 Google Cloud 結算 → 贈金頁，核對本月新增批次（12 個月滾存，帳單更新可能有 1 天延遲）。" },
            { action: "檢查 Prepay 正餘額", detail: "若使用預付帳號，確認自付餘額未歸零以免連帶暫停贈金呼叫。" }
          ],
          verify: "當月新增贈金可見且可用，API Key 呼叫正常。"
        },
        {
          id: "chk-colab-rollover",
          title: "每月清理 Colab 殭屍工作階段並消耗臨期 CU",
          summary: "CU 約 90 天滾存（Pro 約 600 封頂），快到期的算力拿來跑批次超分或轉錄。",
          effort: "月檢",
          tiers: ["pro", "ultra5", "ultra20"],
          steps: [
            { action: "巡檢餘額與殘留機器", detail: "執行指令檢查是否有忘記關閉的 Colab 執行個體與即將滿 90 天的單元。", cmd: "colab usage && colab sessions" },
            { action: "集中消化臨期算力", detail: "把歷史影片超分、faster-whisper 字幕或 Blender 批次算圖集中丟給 L4 消化掉。" }
          ],
          verify: "無殘留執行中工作階段，臨期 CU 已排入批次處理消耗。"
        },
        {
          id: "chk-flow-burn",
          title: "月底前用完 Flow 影片點與 Flow Music 點數",
          summary: "兩套點數池均依月結算，日常優先消耗每天 50 點當天歸零額度。",
          effort: "月檢",
          tiers: ["pro", "ultra5", "ultra20"],
          steps: [
            { action: "查看兩池剩餘點數", detail: "分別開啟 flow.google.com 與 flowmusic.app 右上角面板核對當月剩餘點數。" },
            { action: "月底集中備料", detail: "趕在重設前批次生成常用片頭 BGM 曲庫與空鏡素材庫。" }
          ],
          verify: "重設前剩餘月度點數已轉化為可用音訊或影片素材。"
        },
        {
          id: "chk-quota-monitor",
          title: "日常監控各池餘量並及時切換備用池",
          summary: "單一池觸及 5h 或週上限時切到其他獨立池，不中斷目前工作。",
          effort: "日常",
          tiers: ["pro", "ultra5", "ultra20"],
          steps: [
            { action: "核對即時用量", detail: "在 agy CLI 敲 /usage 看分組餘量，網頁端造訪 gemini.google.com/usage。" },
            { action: "重負載切池分流", detail: "程式設計池吃緊時，把資料彙整與長片審校切給 AI Studio 每日重設池或 Gemini Work 模式。" }
          ],
          verify: "觸發限流前完成任務轉移，主流程無阻塞。"
        }
      ]
    }
  ],
  compare: {
    poolsCallout: {
      title: "核心結構：同一訂閱包含 6 套獨立額度池，互不劃轉",
      introPrefix: "各入口單獨結算，實際可用項目以帳號的 ",
      introLinkLabel: "one.google.com/benefits",
      introLinkUrl: "https://one.google.com/benefits",
      introSuffix: " 頁面為準；雲端硬碟容量僅存檔案，不影響模型上下文長度：",
      items: [
        { name: "Gemini 網頁 / App", desc: "5 小時滾動更新 + 週上限" },
        { name: "Antigravity / agy", desc: "獨立 5h + 週上限（Gemini 與 Claude/GPT 分組）" },
        { name: "AI Studio 網頁", desc: "每日重設免費池（100 萬+ 上下文）" },
        { name: "月度 API 贈金", desc: "每月發放，12 個月滾存" },
        { name: "Colab 運算單元 (CU)", desc: "約 90 天滾存，依卡型計費" },
        { name: "Flow / Flow Music", desc: "影片池與音樂池分開扣點" }
      ]
    },
    headers: [
      "權益",
      "AI Pro · $19.99/月",
      "Ultra 5x · $99.99/月",
      "Ultra 20x · $199.99/月"
    ],
    rows: [
      {
        label: "Gemini / Antigravity",
        pro: { main: "4x 免費版 · 100 萬上下文", sub: "含 Deep Research 與獨立 agy 池" },
        ultra5: { main: "Pro 的 5 倍配額", sub: "優先用 Deep Think / Spark" },
        ultra20: { main: "Pro 的 20 倍配額", sub: "高頻 /swarm 多 Agent 併發" }
      },
      {
        label: "API / Cloud 贈金",
        pro: { main: "$10 / 月（年 $120）", sub: "12 個月有效 · 僅主帳號" },
        ultra5: { main: "$40 / 月（年 $480）", sub: "12 個月有效 · 僅主帳號" },
        ultra20: { main: "$100 / 月（年 $1,200）", sub: "12 個月有效 · 僅主帳號" }
      },
      {
        label: "Colab GPU 算力",
        pro: { main: "200 CU / 月", sub: "開 T4/L4/A100/G4 · 禁 H100" },
        ultra5: { main: "1,000 CU / 月（Pro+）", sub: "全套卡含 H100 · 24h 背景 + 雙 L4" },
        ultra20: { main: "2,000 CU / 月（Pro+）", sub: "全套卡含 H100 · 高併發" }
      },
      {
        label: "Google Flow 影片",
        pro: { main: "1,000 點 / 月 + 50/日", sub: "最高 1080p（≤10s 免費超分）" },
        ultra5: { main: "10,000 點 / 月 + 日刷", sub: "支援 4K 超分 · 更高 Veo 配額" },
        ultra20: { main: "25,000 點 / 月 + 日刷", sub: "支援 4K 超分 · 量產級配額" }
      },
      {
        label: "Flow Music 配樂",
        pro: { main: "10,000 點 / 月", sub: "獨立點數 · Lyria 3.5 商用" },
        ultra5: { main: "10,000–30,000 點 / 月", sub: "多數實測 30,000 · 以帳號頁為準" },
        ultra20: { main: "30,000 點 / 月", sub: "與 Ultra 5x 配額一致" }
      },
      {
        label: "NotebookLM",
        pro: { main: "300 來源 / 本", sub: "4–5x 額度 · 無浮水印匯出" },
        ultra5: { main: "500 來源 / 本", sub: "高併發生成 · 無浮水印匯出" },
        ultra20: { main: "600 來源 / 本", sub: "高併發生成 · 無浮水印匯出" }
      },
      {
        label: "Google One 雲端硬碟",
        pro: { main: "5 TB（部分 10 TB）", sub: "1+5 家庭共享（AI 僅主帳號）" },
        ultra5: { main: "20 TB", sub: "1+5 家庭共享 · 隱私隔離" },
        ultra20: { main: "30 TB", sub: "1+5 家庭共享 · 隱私隔離" }
      },
      {
        label: "YouTube 與生活",
        pro: { main: "YouTube Premium Lite", sub: "正式期主帳號 · 回饋視地區" },
        ultra5: { main: "完整版 YouTube Premium", sub: "Family 或個人版視地區 · Store 10% 回饋" },
        ultraSpan2: true
      },
      {
        label: "Genie 4 與自動化",
        pro: { main: "Tasks + Auto browse", sub: "2 核心 8G 雲端電腦 · 不含 Genie 4" },
        ultra5: { main: "含 Genie 4 世界模型", sub: "Project Mariner + 高併發 Tasks" },
        ultraSpan2: true
      }
    ],
    roles: [
      {
        title: "影音 / 自媒體創作者",
        body: "先去 <code>flowmusic.app</code> 啟用商用音樂池，再用 <strong>Flow</strong>（360p 試動作，Ultra 出 4K）+ <strong>Colab</strong> 掛載 Drive 跑超分、補幀與 ComfyUI。"
      },
      {
        title: "獨立開發者 / Agent 玩家",
        body: "領走每月 <strong>$10/$40/$100 API 贈金</strong>並設預算上限，再配 <code>agy</code> + <code>google-colab-cli</code> + <code>gws</code> 與 Drive 共享匯流排。"
      },
      {
        title: "調研 / 寫作 / 學習",
        body: "用 <strong>Deep Research / Tasks → Google Docs → NotebookLM</strong> 萃取帶引用事實庫和雙人 Podcast，配每日 7:30 晨間簡報。"
      },
      {
        title: "家庭與日常辦公",
        body: "去 Google One 手動開啟 <strong>1+5 家庭共享</strong>，授權 Chrome Connected Apps，用 Meet 24h 與 Calendar 預約頁平替付費工具。"
      }
    ],
    retired: {
      title: "已停用與舊口徑提醒",
      items: [
        "<strong>Whisk 已停用</strong>：原圖像混搭能力已併入 Google Flow。",
        "<strong>Jules 即將關停</strong>：已轉唯讀並逐步遷移至 Antigravity 雲端代理體系。",
        "<strong>Firebase Studio 停新註冊</strong>：將於 2027-03-22 下線，原型請用 AI Studio Build，專案遷至 Antigravity。",
        "<strong>舊價口徑已拆分</strong>：原 $249.99/月統一定價已拆為 Ultra 5x（$99.99/月，$40 贈金）與 Ultra 20x（$199.99/月，$100 贈金）。"
      ]
    }
  },
  playbooks: {
    workflows: [
      {
        id: "wf-1",
        title: "工作流 1：三套獨立池併發 + Google Drive「共享記憶體匯流排」",
        desc: "把研究、審片與程式開發拆給不同池子，用 Drive（或 Mac Gemini Work 模式）零複製接力。",
        nodes: [
          { step: "Step 1 · 雲端準備", title: "Google Drive 雙向同步", desc: "程式碼庫、架構規則、進度文件與 skills 放入 Drive 同步目錄（或用 gws CLI 讀寫）。" },
          { step: "Step 2 · AI Studio 每日池", title: "審長片 / 讀百頁文件", desc: "丟給 AI Studio 網頁端每日重設池（100 萬+ 上下文），不消耗本機開發額度。" },
          { step: "Step 3 · Gemini App 獨立池", title: "Deep Research + 規劃", desc: "調研競品與全網資料，在 Drive 收件匣落盤清晰方案或任務清單。" },
          { step: "Step 4 · Antigravity 程式池", title: "agy 寫程式跑測試", desc: "本機 Antigravity 讀取 Drive 方案改多檔案、跑單元測試，兩邊再交叉 Review 程式碼。" }
        ],
        tip: "Drive 非 Git，勿兩邊同時寫入同一檔案；Gemini App 無法刪檔案；Antigravity 內開啟 Orchestrator 分流更省週額度。"
      },
      {
        id: "wf-2",
        title: "工作流 2：Gemini 4 + Antigravity 三通道全自動出片閉環",
        desc: "由 Antigravity 總控：分析參考影片 → 反推提示詞 → 畫定妝照 → 自動選通道出片 → 配回原聲 → 抽 6 幀比對。",
        nodes: [
          { step: "Step 1 · 拆片定角", title: "Gemini 4 看片 + 定妝", desc: "Antigravity 分析原片運鏡節奏，生成角色定妝照（依服裝特徵認人，勿依左右位置）。" },
          { step: "Step 2 · 通道 A（背景直出）", title: "Gemini API（用月度贈金）", desc: "參考片 ≤10s、去音軌、先跑 360p 試構圖。適合省心全自動背景輪詢。" },
          { step: "Step 3 · 通道 B（網頁灰模）", title: "Google Flow（用會員點數）", desc: "參考片可達 15s；真人影片先轉 Depth-Anything-V2 深度灰模過審，Nano 2 免費生圖。" },
          { step: "Step 4 · 通道 C & 驗收", title: "外部工具 + 抽幀比對", desc: "超 15s 多人複雜換位可切外部 CLI 尾幀續寫；成品配回原聲並抽 6 幀並排驗收。" }
        ],
        tip: "Pro 跑通流程夠用（兩輪除錯約消耗 $6 贈金與 268 Flow 點），高頻日更建議 Ultra 5x/20x。"
      },
      {
        id: "wf-3",
        title: "工作流 3：Ultra 全家桶內容生產接力（Gemini 總指揮流水線）",
        desc: "先把方案文字和定妝圖鎖死，再出配樂和影片，網頁跑不動的大算圖丟給 Colab。",
        nodes: [
          { step: "Step 1 · 總指揮", title: "Gemini 出方案寫分鏡", desc: "定好 MV/短片結構、台詞、鏡頭景別與每個工具的提示詞。" },
          { step: "Step 2 · 定畫面與配樂", title: "Nano Banana + Flow Music", desc: "先一次畫齊所有關鍵幀鎖臉；Flow Music (Lyria) 出整首歌並記下高潮秒數對齊鏡頭。" },
          { step: "Step 3 · 出片與重算", title: "Flow + Colab (L4/A100)", desc: "Flow 圖生影片（或 Colab 跑 Blender 光追 / ComfyUI MiniMax H3 / FlashVSR+ 升 2K）。" },
          { step: "Step 4 · 審片與潤飾", title: "Gemini 看片打分 + 改稿", desc: "把初剪丟回 Gemini 挑剔審片官逐秒挑毛病，再用去 AI 味提示詞潤飾發佈文案（人工終核）。" }
        ],
        tip: "Gemini 報的秒數有時會偏差，需人眼拖進度條複核；影片生成成本最高，永遠放在最後一步。"
      },
      {
        id: "wf-4",
        title: "工作流 4：Tasks / Deep Research → Docs → NotebookLM 深度蒸餾",
        desc: "適合產業調研、長文寫作與課程資料整理：先多代理並行抓全網，再在 Notebook 鎖死引用出處。",
        nodes: [
          { step: "Step 1 · 並行調研", title: "Tasks / Deep Research", desc: "拉起多子代理檢索權威報告與網頁，自動寫出帶引用的 Google Docs。" },
          { step: "Step 2 · 批次灌庫", title: "Web Importer 進 Notebook", desc: "連同官方 PDF、有字幕 YouTube 播放清單一次灌入同一筆記本（Pro 300 / Ultra 500–600 源）。" },
          { step: "Step 3 · 事實蒸餾", title: "抽帶編號事實庫與提綱", desc: "先要求只基於來源萃取硬數據、衝突點與反共識洞察，不直接一鍵代寫。" },
          { step: "Step 4 · 多模態成片", title: "Podcast + 簡報 + 成稿", desc: "Studio 一鍵出無浮水印雙人 Podcast/演講簡報，同時按事實骨架回 Gemini 分段成稿。" }
        ],
        tip: "增補新來源後，已生成的 Podcast 和簡報不會自動更新，記得點擊重新生成。"
      },
      {
        id: "wf-5",
        title: "工作流 5：輕薄筆電 + Antigravity + CLI 工具鏈",
        desc: "無需高規獨顯主機，在一個終端視窗內同時調度雲端 A100/L4、GCP 贈金、Google Drive 與 Flow。",
        nodes: [
          { step: "CLI 1 · 算力", title: "google-colab-cli", desc: "終端呼叫 T4/L4/A100 跑超分、Blender、MiniMax H3，跑完自動 colab stop。" },
          { step: "CLI 2 · 帳單", title: "Developer Program 綁定", desc: "啟用每月 $10–$100 贈金並綁定結算帳號，CLI/腳本呼叫 Gemini 與 Cloud 自動抵扣。" },
          { step: "CLI 3 · 網碟辦公", title: "gws (Workspace CLI)", desc: "一條指令接管 Drive、Gmail、Docs、Sheets 大檔案同步，省去折騰 rclone。" },
          { step: "CLI 4 · 媒體", title: "Browser / Flow 協作", desc: "網頁端控制 15s 影片與高畫質超分匯出，本機腳本負責切片、灰模前處理與音軌合成。" }
        ],
        tip: "大檔案（>15MB）走 colab upload 代理環境易卡逾時，建議 1.5MB 分片或機房直接 git clone / aria2c 拉取。"
      }
    ],
    tools: [
      {
        id: "ben-api-studio",
        cat: "api",
        title: "API 贈金與 AI Studio",
        sub: "效率工具接入 · Build 原型直出 · 影片 API 省錢呼叫",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "開啟 AI Studio", url: "https://aistudio.google.com/" },
        tips: [
          "零程式碼效率連動：把 Key 填入沉浸式翻譯、Cherry Studio、Chatbox、Obsidian Copilot、Pot/Bob，或接入 n8n/Dify 做定時摘要。",
          "AI Studio Build（aistudio.google.com/apps）支援用自然語言生成網頁/Android 原型並一鍵部署 Cloud Run（替代即將下線的 Firebase Studio）。",
          "綁結算升為付費層級後，輸入資料預設不再用於訓練模型。"
        ],
        pitfalls: [
          "呼叫影片模型（如 Omni 1.2 Flash）時參考片需 ≤10s 且去音軌，預設 720p 約 $1.58/條，務必先用 360p 試跑。",
          "帳單餘額更新有延遲，隔天再核對實際消耗；切勿把 API Key 硬編碼進公開倉庫。"
        ]
      },
      {
        id: "ben-colab",
        cat: "compute",
        title: "Google Colab 雲端 GPU 算力",
        sub: "CLI 無人值守 · 影片超分補幀 · Blender 光追 · ComfyUI",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "開啟 Colab", url: "https://colab.research.google.com/" },
        tips: [
          "批次畫質修復：Real-ESRGAN 超分 + ffmpeg/RIFE 補幀 + RVM 去背輸出 ProRes 4444 .mov，20s 視窗斷點續跑。",
          "Blender 光追加 --denoiser oidn 時優先用 L4（Ada RT Core 比 A100 和 T4 都省算力）；ComfyUI 用 aria2c -x 16 -s 16 拉大模型約 2–5 分鐘冷啟動。",
          "高頻批次處理：faster-whisper 10x 字幕、Qwen3-TTS 配音、MinerU PDF 轉 MD、混元 3D（先去白底）與 G4 96GB 拉 321B 模型介面。"
        ],
        pitfalls: [
          "開機發呆也扣單元且延遲 10–30 分鐘顯現；>30 分鐘任務用 start_new_session=True 背景跑 + 短輪詢，>15MB 檔案切 1.5MB 分片上傳。",
          "嚴禁短時間高頻狂刷搶卡，嚴禁代理、挖礦、直播推流或違規合成。"
        ]
      },
      {
        id: "ben-flow",
        cat: "media",
        title: "Google Flow & Flow Music",
        sub: "Ingredients 鎖角色 · 深度灰模過審 · Lyria 商用配樂",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "開啟 Google Flow", url: "https://flow.google.com/" },
        tips: [
          "鎖角色工作流：用免費的 Nano Banana 2 生成正/側/全身素顏照存 Ingredients，每次換景都從原圖重傳；Scenebuilder 中同景用 Extend、切鏡用 Jump To。",
          "真人參考防退審：本機用 Depth-Anything-V2 轉成深度灰模影片，在 Flow 點「+」→「影片」確認 15s 後再送出。",
          "Flow Music 按「主題/情緒/曲風/人聲/BPM/樂器」六要素出歌，匯出 MP3/WAV 內建商用授權。"
        ],
        pitfalls: [
          "送出前務必確認底部時長顯示 15 秒，避免停在圖片標籤被按 8 秒純圖誤扣點；Flow 自產 ≤10s 片段直接在站內免費超分。",
          "非官方 gflow-cli 僅傳圖且有改版/風控風險，正式產出優先走官方網頁。"
        ]
      },
      {
        id: "ben-multi-pool",
        cat: "agent",
        title: "多獨立池協同：Gemini App + agy + AI Studio",
        sub: "研究、長片與寫程式拆分跑，週額度翻倍利用",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "查看 Gemini 用量", url: "https://gemini.google.com/usage" },
        tips: [
          "AI Studio 每日重設池專門拿來啃百頁 PDF 與逐秒看長影片，Antigravity 專注改程式碼跑測試，彼此互不佔額度。",
          "Mac 桌面端 Gemini Work 模式可直接讀本機檔案，MCP 配額與 Antigravity 獨立。",
          "agy 常用控制：/model 切模型、/effort 調推理深度、/swarm 多代理併發、/compact 收口上下文。"
        ],
        pitfalls: [
          "Google Drive 同步目錄不能當 Git 用：切忌兩端同時改同一個檔案，且 Gemini App 無法直接刪檔案。"
        ]
      },
      {
        id: "ben-tasks-scheduled",
        cat: "agent",
        title: "Gemini Tasks 雲端電腦 & Scheduled 定時",
        sub: "2 核心 8G Debian 12 沙箱 · 並行調研落盤 · 定時簡報",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "開啟 Gemini", url: "https://gemini.google.com/" },
        tips: [
          "需要美國出口測連通性、跑臨時 Python 校驗或拉 GitHub 倉庫時，直接切到 Task 模式當輕量臨時 VPS。",
          "競品與產業調研交給 Tasks 並行子代理直接生成帶引用連結的 Google Docs，再一鍵餵給 NotebookLM。"
        ],
        pitfalls: [
          "Tasks 沙箱屬於臨時環境，重要產物及時儲存進 Drive，不要在沙箱內長期存放私鑰。"
        ]
      },
      {
        id: "ben-notebook",
        cat: "office",
        title: "NotebookLM 高配額研究工作室",
        sub: "300–600 來源 · 事實萃取防幻覺 · 無浮水印 Podcast 與簡報",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "開啟 NotebookLM", url: "https://notebooklm.google.com/" },
        tips: [
          "長文寫作閉環：先用 Web Importer 灌入 20–80 個一手來源，只抽帶編號硬數據與提綱，再回 Gemini 分段成稿。",
          "支援勾選部分來源定點提問，並無浮水印匯出雙人 Podcast（Deep Dive / Brief / Critique）或逐頁可改的 PDF 簡報。",
          "5 小時生成滿額時可點 Generate later 排入背景佇列自動跑完。"
        ],
        pitfalls: [
          "讀 YouTube 主要依賴影片字幕，無字幕純畫面示範會漏資訊；增補新來源後，已生成的 Podcast 與簡報需手動重跑。"
        ]
      },
      {
        id: "ben-chrome-autobrowse",
        cat: "agent",
        title: "Chrome Auto browse & 側欄生態協同",
        sub: "跨站比價填表 · @gemini 位址列 · 10 分頁橫評",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "開啟 Connected Apps", url: "https://gemini.google.com/customize/connectors" },
        tips: [
          "點擊右上角「問問 Gemini」下達多步跨站比價或加購任務，確認方案後啟動，出現藍色託管邊框時可隨時點接管。",
          "位址列敲 @gemini + Tab 直接問；側欄敲 @ 最多掛 10 個已開分頁橫向對比；在 YouTube 播放頁直接寫時間戳摘要進 Docs/Keep。"
        ],
        pitfalls: [
          "無痕模式下側欄協同與關聯應用均不可用；遇到登入、授權或最終付款環節必須人工接管。"
        ]
      },
      {
        id: "ben-workspace",
        cat: "office",
        title: "Workspace 辦公全家桶 + gws CLI",
        sub: "Meet 24h · Calendar 多預約頁 · Sheets Canvas · Gems",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "查看 gws CLI 倉庫", url: "https://github.com/googleworkspace/cli" },
        tips: [
          "用 Meet（24 小時會議、Drive 錄影、Take notes for me 紀要）與 Calendar 多預約頁替代第三方付費 SaaS。",
          "Sheets Canvas 用自然語言生成 KPI 卡片、聯動篩選器與預警列，點「核准」原地寫原生公式；Gmail 側欄回信後可一鍵把截止日期建檔成 Docs。",
          "把固定寫作規範和樣稿固化成專屬 Gems，與 Chrome / Skills 互補。"
        ],
        pitfalls: [
          "Sheets Build Beta 等新特性按地區灰度開放，以個人介面實際按鈕顯示為準。"
        ]
      },
      {
        id: "ben-genie-labs",
        cat: "media",
        title: "Project Genie (Genie 4) & Google Labs",
        sub: "Ultra 專屬可走入 3D 世界 · Photos / Stitch / Pomelli",
        tiers: ["ultra5", "ultra20"],
        tips: [
          "Genie 4 支援一句話生成內建原聲的互動 3D 世界，並可在漫遊中途動態加物體（2–4 秒回應）；網頁卡頓時可在 Colab 內用程式碼生成長素材。",
          "Colab 跑出的長素材先讓 Gemini 按秒打分篩選高分片段再剪輯。",
          "Labs 附帶 Stitch（自然語言畫 UI 原型）、Pomelli（抽官網品牌色與字體出行銷圖）與 Photos 影片化工具。"
        ],
        pitfalls: [
          "Project Genie 僅歸屬 Ultra 方案，Pro 搜不到屬正常情況；中途往世界裡新加物體有時偏小或出現在遠處。"
        ]
      },
      {
        id: "ben-storage-family",
        cat: "life",
        title: "5TB–30TB 雲端儲存 & 1+5 家庭組",
        sub: "Colab 高速大容量掛盤 · 成員隱私隔離",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "開啟家庭共享設定", url: "https://one.google.com/settings" },
        tips: [
          "直接把 Google Drive 掛載進 Colab 當素材與模型中轉盤，存放高畫質原片、Blender 工程與 ComfyUI 成品。",
          "配合桌面同步或 gws CLI，作為多池 AI 工作流的統一雲端目錄。"
        ],
        pitfalls: [
          "家庭組成員共享同一總容量池，相簿、郵件與檔案預設互不可見；AI/開發者額度與 Pro 的 YouTube Lite 均不隨家庭共享。"
        ]
      },
      {
        id: "ben-life-hardware",
        cat: "life",
        title: "生活娛樂、硬體回饋與開發者回本",
        sub: "YouTube Premium · Health · Home · Store 10% · Cloud 徽章",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "開啟 Google One 福利頁", url: "https://one.google.com/benefits" },
        tips: [
          "核對地區福利頁已啟用 YouTube、Home 或 Health 後，退掉重複的個人付費訂閱省下重複開銷。",
          "正式付費期在受支援國家官網買 Pixel / Watch / Buds / Nest 可獲 10% 商店抵用金；關聯 Developer Program 可領 Cloud 技能徽章抵用金與 NVIDIA 開發者計畫資格。"
        ],
        pitfalls: [
          "免費試用期下單通常不觸發 Store 10% 回饋；不同國家 Ultra 帳號福利頁差異較大，切勿未核對就預設必含 YouTube。"
        ]
      }
    ]
  },
  toolkit: {
    gpuTable: {
      headers: ["顯示卡", "顯存", "參考費率", "最適合的場景與結論"],
      rows: [
        {
          model: "Tesla T4",
          vram: "15–16 GB",
          rate: "~1.2 CU/hr",
          fit: "秒出保底、faster-whisper 10x 字幕、輕量超分與探針；Blender 比 L4 慢 5.7 倍且總價反貴 3 倍"
        },
        {
          model: "NVIDIA L4",
          tag: "主力",
          vram: "22.5–24 GB",
          rate: "~1.9–2.3 CU/hr",
          fit: "性價首選（帶 Ada RT Core）：Blender 光追、MiniMax H3、FlashVSR+ 2K 超分、Z-Image-Turbo、MinerU、混元 3D"
        },
        {
          model: "NVIDIA A100",
          vram: "40 / 80 GB",
          rate: "~8.2–11.0 CU/hr",
          fit: "無光追核心，勿跑 Blender/超分；專留給吃滿 80GB 顯存的多參考圖 AI 影片生成"
        },
        {
          model: "NVIDIA G4",
          vram: "96 GB",
          rate: "~10 CU/hr",
          fit: "96GB 巨顯存可跑 321B 開源大模型 API（~102 tok/s），缺貨常見需錯峰"
        },
        {
          model: "NVIDIA H100",
          tag: "Ultra",
          vram: "旗艦級",
          rate: "高費率",
          fit: "Pro 鎖定不可用；Ultra 解鎖全套算力與 24h 背景執行"
        }
      ]
    },
    prompts: [
      {
        id: "cmd-api-env",
        title: "1. AI Studio API 金鑰安全存放（本機 .env）",
        desc: "把領取的 API Key 存入僅目前使用者可讀的 .env 檔案，避免硬編碼洩漏。",
        code: `mkdir -p ~/.config/video-gen
printf 'GEMINI_API_KEY=你的_AI_Studio_API_Key\\n' > ~/.config/video-gen/.env
chmod 600 ~/.config/video-gen/.env`
      },
      {
        id: "cmd-colab-basics",
        title: "2. google-colab-cli 安裝、授權與常用指令",
        desc: "首次授權務必全選 OAuth scope；跑完任務必須 stop + sessions 確認歸零。",
        code: `# 安裝官方 CLI（需 Python 3.12+，推薦 uv）
uv tool install google-colab-cli
uv tool update-shell

# 首次授權與日常檢查
colab version
colab usage        # 查剩餘 CU、即時費率與執行中機器
colab sessions     # 查有沒有忘關的殭屍工作階段
colab stop         # 關機（指定工作階段加 -s <name>）

# 常用任務指令
colab new -s work --gpu L4
colab upload -s work local.py /content/local.py
colab exec -s work --timeout 900 -f remote.py
colab download -s work /content/out.mp4 ./out.mp4
colab log -s work -o record.ipynb   # 匯出執行日誌為筆記本重現留檔
colab run --gpu T4 check_gpu.py     # 一次性借卡跑完即銷毀`
      },
      {
        id: "cmd-colab-grab",
        title: "3. Colab 自動錯峰搶卡腳本（含快速失敗環境變數）",
        desc: "遇到 503 預設傻等 3 分鐘；設 COLAB_CLI_ASSIGN_RETRIES=0 立即傳回並間隔 30s 輪詢。",
        code: `while true; do
  for gpu in L4 A100 G4; do
    if COLAB_CLI_ASSIGN_RETRIES=0 colab new -s fast --gpu "$gpu"; then
      echo "搶到 $gpu"
      break 2
    fi
  done
  sleep 30
done
# 建議錯峰時段（台北時間）：06:00–11:00、14:00–20:00
# 進階：可先開一台 T4 保底跑第一個任務，腳本跳過 T4 背景搶 L4（避免 412）`
      },
      {
        id: "cmd-colab-rules",
        title: "4. 貼給 Agent 的 Colab 扣費鐵律規則（防燒卡）",
        desc: "貼入專案規則檔或對話首條約束 Agent 行為。",
        code: `使用 Google Colab（colab 命令列）時遵守：
1. 開機前先跑 colab usage 記餘額；讀不到餘額就停下來問我。
2. T4、L4 可以自己開；A100、G4、H100 和高記憶體機器要先問我。
3. 每個任務用自己的工作階段名稱和本機記錄檔（--config），只關自己開的機器，看到別的工作階段不要碰。
4. 先拿 1 幀或 2 秒試跑，確認沒問題再跑全量。
5. 長任務的 colab exec 一律加 --timeout 900（超 30 分鐘任務改用機內 start_new_session=True 背景程序 + 本機短輪詢）。
6. 不管成功失敗，結束必須 colab stop，再用 colab sessions 確認，10 分鐘後複查一次餘額。
7. 永遠不要買單元。`
      },
      {
        id: "pmt-antigravity-api",
        title: "5. Antigravity 呼叫 Gemini API 自動出片指令（用月度贈金）",
        desc: "自動去音軌、依 10 秒上限切段、先出 360p 並抽 6 幀並排比對。",
        code: `幫我用 Gemini API 的影片模型（先列出可用模型，優先 gemini-omni-1.2-flash）做一段影片：
參考影片：<原影片路徑>，角色圖：<定妝照路徑們>，API 金鑰在 <金鑰檔案路徑>。
規則：
1. 參考影片先去掉音軌；超過 10 秒就依鏡頭切成 ≤10 秒的幾段，每段時長 ≥ 要生成的時長；
2. 先出 360p，確認構圖和動作沒問題再問我要不要出高畫質；
3. 提示詞裡依服裝特徵綁定替換角色，寫明「角色圖只鎖長相服裝，動作和背景照原片」；
4. 用非同步方式送出，輪詢到完成再下載；
5. 出片後把原影片的音軌配回去，原片和成片各抽 6 幀拼圖給我看；
6. 每次送出前告訴我大概花多少錢。`
      },
      {
        id: "pmt-antigravity-flow",
        title: "6. Antigravity 操作 Google Flow 深度灰模出片指令（用會員點數）",
        desc: "本機 Depth-Anything-V2 轉深度灰模防退審，15 秒整條直出。",
        code: `幫我用 Google Flow 出一條影片（Flow 網址：https://flow.google.com/）。
1. 先用 Depth-Anything-V2 把 <原影片路徑> 轉成深度灰模影片，轉好告訴我，我來拖進 Flow 新專案；
2. 用瀏覽器開啟 flow.google.com，在專案內用 Nano Banana 2 準備好單人角色圖（不扣影片點數）；
3. 點「+」，先在「影片」標籤掛灰模，確認底部顯示 15 秒，再在「圖片」標籤勾單人角色圖，不要掛多人合成圖；
4. 先選 360p 跑一條，下載後配回原音軌，抽幀和原片對比給我看；
5. 每次送出前報一下要扣多少點、還剩多少點。`
      },
      {
        id: "pmt-notebook-facts",
        title: "7. NotebookLM「事實萃取 + 長文骨架」提示詞",
        desc: "壓制大模型幻覺與套話，強制每條數據附帶來源引用編號。",
        code: `請嚴格基於本筆記本中的全部來源（禁止引入來源之外的猜測），為我整理一份長文寫作事實庫：
1. 【硬核數據與版本】：列出所有可驗證的具體數字、定價、配額、日期與版本號，每條必須附來源引用編號。
2. 【來源衝突與邊界】：指出不同來源之間說法矛盾的地方，以及各工具/方案明確做不到的限制和坑點。
3. 【3 個反共識切入點】：找出大多數人容易誤解、但一手資料裡明確反轉的 3 個觀點，配原文證據。
4. 【實戰長文大綱】：基於以上事實，給出一個 4~5 節的實戰型長文提綱，每一節標明「核心結論 + 對應的事實編號 + 建議做成速查表還是程式碼區塊」。`
      },
      {
        id: "pmt-workspace-ops",
        title: "8. Gemini Scheduled 晨間簡報 / Sheets Canvas / Gmail 一鍵建檔",
        desc: "日常辦公全家桶最常複用的三條指令組合。",
        code: `【A. Scheduled Actions 晨間簡報（每天 7:30）】
請幫我建立一個名為「晨間簡報」的 Scheduled Action。從下一次台北時間早上 7:30 開始，每天執行一次。檢查我過去 24 小時的 Gmail 未讀郵件和今天的 Google Calendar 行事曆，輸出一份 3 分鐘能看完的晨間簡報：
1. 今天必須回覆或處理的緊急郵件（最多 5 條，附寄件人和一句話核心訴求）
2. 今天所有會議的時間、與會人及會前要準備的資料
3. 其他低優先級通知郵件合併成一句話帶過

【B. Sheets Canvas 互動式複盤面板】
基於目前表格數據，用 Sheets Canvas 生成一個互動式月度複盤面板：
1. 頂部放 4 張核心 KPI 卡片（總計、環比變化、最高項、異常項）
2. 中間加一個依「類別」和「月份」聯動篩選的趨勢圖
3. 底部列出 Top 5 貢獻項和低於均值 20% 的預警列
所有彙整綁定原表公式，後續追加新列時面板自動更新。

【C. Gmail 側欄讀信回信 + 一鍵建檔】
先幫我總結這封郵件裡對方最關心的 3 個問題，起草一封簡潔禮貌的回覆給我看。我確認後，再把郵件裡的截止日期、交付物和負責人整理成一張表格，新建一份 Google Docs 會議議程存進 Drive。`
      },
      {
        id: "pmt-creative-4",
        title: "9. 影片與內容創作 4 連提示詞：MV 接力 / 剪輯方案 / 挑剔審片 / 文案去 AI 味",
        desc: "適合 Gemini 網頁/App 總指揮串聯 Lyria、Nano Banana 與 Flow 的整套提示詞。",
        code: `【1. 做 MV 4 步流】
我想做一條 MV，主題是：[主題]，想傳達的一句話是：[金句]，橫屏 16:9。依 4 步推進，每步做完停下等我確認：
1. 寫 5 段情緒遞進的歌詞，拆成 10 到 14 個鏡頭（景別、動作、情緒）。
2. 我用 Lyria 出歌並告訴你副歌和高潮在第幾秒後，給每個鏡頭分配時長，對齊鼓點。
3. 給每個鏡頭寫一條 Nano Banana 出圖提示詞，主角長相、服裝、色調每條都寫同樣的描述。
4. 給每張關鍵幀寫一條 Flow 圖生影片提示詞，寫清鏡頭怎麼動、主體做什麼。

【2. 看原始素材出剪輯方案】
看完我給你的這幾段影片素材：[檔案名]。目標：剪成一條 30 到 40 秒、能直接發的短片，觀眾是：[寫清楚誰看]。請給我一份剪輯方案：
1. 每 2 秒給畫面打一次分（1 到 10），說明扣分原因（穿幫、僵住、模糊、雜音）。
2. 只挑分數最高的片段，列出：用哪段素材的第幾秒到第幾秒、放在成片的什麼位置、為什麼。
3. 配樂方向一句話；字幕不超過 4 句，寫出每句和出現的時間。
4. 列出你沒看清、拿不準的地方，不許猜。

【3. 挑剔審片官】
你是很挑剔的審片官。從頭到尾看完並聽完 [影片檔案名]。按市面上同類爆款的水準打分（滿分 10），不要因為「已經比上一版好」就給高分。
1. 畫面：模糊、切頭、壓字、錯別字、穿幫、僵住。
2. 節奏：前 3 秒能不能留住人，中間哪幾秒拖。
3. 聲音：人聲和字幕有沒有錯位，有沒有雜音、配樂蓋過人聲。
優點最多 3 句，其餘全寫問題。按「必須改 / 建議改」排序，每條寫清大概第幾秒、看到或聽到了什麼、怎麼改。

【4. 文案去 AI 味】
下面是我寫的草稿。內容和數據都是對的，但讀起來有「AI 味」。請改寫：
1. 事實、數字、順序一個都不許改，不許加我沒寫的經歷和感受。
2. 像一個真人在跟朋友講自己試出來的東西：先說看到了什麼，再說判斷。允許短句，允許一句話單獨成段。
3. 刪掉這些：對仗排比、「不是……而是……」、空泛的總結句、每段結尾的昇華、「值得一提的是」「總的來說」這類連接詞。
4. 小標題改成一句人話，讓人看了就知道這段的結論。
5. 最後用 3 行列出：刪掉了哪類句子、保留了什麼、哪一處你拿不準需要我確認。`
      }
    ]
  }
};
