window.GUIDE_LOCALES = window.GUIDE_LOCALES || {};

window.GUIDE_LOCALES["zh-CN"] = {
  code: "zh-CN",
  shortLabel: "简",
  name: "简体中文",
  pageTitle: "Google AI 权益领取指南",
  brandTitle: "Google AI 权益领取指南",
  metaDescription: "Google AI Pro、Ultra 5x 与 Ultra 20x 订阅权益领取清单与操作步骤，涵盖每月 $10–$100 API 赠金、Colab GPU 算力、Flow 视频与商用配乐、NotebookLM、1+5 家庭共享及常用 CLI 命令。",
  ui: {
    nav: {
      claim: "领取步骤",
      compare: "权益对照",
      playbooks: "进阶玩法",
      toolkit: "命令与提示词"
    },
    navAria: "主导航",
    tierAria: "按订阅档位筛选",
    catAria: "按工具分类筛选",
    searchPlaceholder: "搜索权益、步骤、命令或提示词...",
    searchAria: "搜索内容",
    searchClearAria: "清除搜索",
    langAria: "选择页面语言",
    langTitle: "切换语言",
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
      agent: "多池与 Agent",
      office: "办公与笔记",
      life: "存储与生活"
    },
    emptyState: "当前筛选或搜索条件下没有匹配条目。请清空搜索词或切回「全部」档位。",
    footer: "纯静态本地单页 · 清单进度、语言与主题自动保存在浏览器本地",
    progressFmt: "已完成 {done} / {total} ({pct}%)",
    nextStep: "定位下一步",
    nextUpBadge: "下一步",
    expandAll: "展开全部步骤",
    collapseAll: "收起全部步骤",
    viewSteps: "查看步骤",
    hideSteps: "收起步骤",
    reset: "重置",
    confirmReset: "确认重置？",
    copy: "复制",
    copied: "已复制",
    copyFailed: "复制失败",
    themeToLight: "切换到浅色主题",
    themeToDark: "切换到深色主题",
    ultraOnlyBadge: "Ultra 专属",
    verifyLabel: "完成标志",
    cautionLabel: "注意",
    playbookLabels: {
      tips: "核心玩法",
      pitfalls: "避坑边界"
    },
    workflowTipPrefix: "要点：",
    sections: {
      compareTitle: "各档位核心权益对照表",
      compareSub: "点击上方档位可高亮对应列",
      rolesTitle: "按场景优先领取",
      workflowsTitle: "5 套跨工具协同工作流",
      workflowsSub: "用 Google Drive、CLI 与浏览器侧栏串联独立池，避免单一配额过早耗尽",
      toolPlaybooksTitle: "分工具进阶玩法与避坑",
      toolPlaybooksSub: "已领取后怎么用最划算，以及容易踩空的规则边界",
      gpuTitle: "Colab 显卡选卡参考",
      gpuSub: "费率随负载浮动，用完务必执行 colab stop",
      promptsTitle: "常用命令与提示词模板",
      promptsSub: "点击卡片右上角直接复制"
    }
  },
  claimStages: [
    {
      id: "stage-1",
      title: "阶段一：开通当天必领与防扣费（约 10 分钟）",
      items: [
        {
          id: "chk-benefits-audit",
          title: "核对账号地区的生活与硬件福利",
          summary: "不同国家/地区、试用期与正式期开放项目差异很大，先确认已亮起的权益。",
          effort: "1 分钟",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "打开 Google One 福利页", url: "https://one.google.com/benefits" },
          steps: [
            { action: "登录福利总览页", detail: "用开通会员的主 Gmail 账号打开 one.google.com/benefits。" },
            { action: "逐项点击激活", detail: "核对并启用页面已亮起的权益：YouTube Premium、Google Health Premium、Google Home Premium 与 Google Store 10% 返现。" }
          ],
          verify: "页面中符合你所在地区的福利卡片状态已变为已激活或已绑定。",
          caution: "免费试用期通常不触发 Store 10% 硬件返现，部分地区福利页只列核心 AI 项。"
        },
        {
          id: "chk-api-credits",
          title: "领取每月 $10 / $40 / $100 API 赠金并绑定结算",
          summary: "不主动领取并绑定结算账号不会到账；每笔 12 个月有效且仅限主账号。",
          effort: "3 分钟",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "打开 Developer Benefits", url: "https://me.developers.google.com/benefits" },
          steps: [
            { action: "进入领取入口", detail: "打开 aistudio.google.com（左下角 Claim free API credits）或 me.developers.google.com/benefits（加入计划 → 福利 → 高级）。" },
            { action: "绑定 Cloud Billing 并预充激活", detail: "创建或选择结算账号，点 Redeem and Continue 并勾选「始终使用此结算账号 / Auto-apply future credits」。" },
            { action: "给项目绑结算并妥善存 Key", detail: "在 aistudio.google.com/api-keys 为项目设置结算，随后把 Key 存入本机 600 权限文件。", cmd: "mkdir -p ~/.config/video-gen && printf 'GEMINI_API_KEY=你的Key\\n' > ~/.config/video-gen/.env && chmod 600 ~/.config/video-gen/.env" }
          ],
          verify: "Cloud Billing 赠金页显示 Google Developer Program benefit 且状态为可用。",
          caution: "新开 Prepay 预付费账号需先充值至少 $5 保持正余额；自付余额归零会暂停服务。"
        },
        {
          id: "chk-billing-cap",
          title: "锁死 Cloud 预算告警并关闭 Auto-reload",
          summary: "防止脚本死循环或高分辨率视频 API 调用打穿赠金后反扣信用卡。",
          effort: "2 分钟",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "打开 Cloud Billing", url: "https://console.cloud.google.com/billing" },
          steps: [
            { action: "关闭自动充值", detail: "在 Google Cloud 结算设置中确认关闭「Auto-reload（自动充值）」。" },
            { action: "设定月度预算阈值", detail: "进入 Budgets & alerts，按当月赠金额度（$10/$40/$100）设置预算告警线。" }
          ],
          verify: "Billing 面板已显示生效的月度预算告警，且 Auto-reload 处于关闭状态。"
        },
        {
          id: "chk-family-share",
          title: "手动开启 5TB / 20TB / 30TB 1+5 家庭共享",
          summary: "云盘空间不会自动共享给家人，必须管理员手动开启（最多拉 5 名成员）。",
          effort: "2 分钟",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "打开 Google One 设置", url: "https://one.google.com/settings" },
          steps: [
            { action: "开启家庭共享开关", detail: "主账号打开 one.google.com/settings，展开「管理家庭设置」，开启「与家人共享 Google One」。" },
            { action: "邀请家庭成员", detail: "发送最多 5 个邀请名额（含主号共 6 人，各自照片、邮件与文件隐私隔离）。" }
          ],
          verify: "家庭设置页显示共享已开启，成员列表可看到受邀成员已加入。",
          caution: "API 赠金、Colab CU 与 Pro 的 YouTube Lite 仅主号独享；家人用 AI 功能需年满 18 岁。"
        },
        {
          id: "chk-flow-music",
          title: "单独登录激活 Flow Music Plus 商用配乐池",
          summary: "与 Flow 视频积分完全分开结算（10,000–30,000 点/月），Lyria 3.5 自带商用授权。",
          effort: "1 分钟",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "打开 Flow Music", url: "https://flowmusic.app" },
          steps: [
            { action: "登录激活独立配乐池", detail: "访问 flowmusic.app（或 flowmusic.google），点右上角 Log in 登录订阅主号。" },
            { action: "测试生成与导出", detail: "生成一段样曲后点底部「... → Download」，确认可下载 MP3/WAV。" }
          ],
          verify: "右上角头像面板显示 Flow Music Plus 已激活及当月音乐积分余额。"
        },
        {
          id: "chk-connectors",
          title: "打通 Chrome Gemini 侧栏 Connected Apps",
          summary: "不授权关联应用，浏览器侧栏无法读取你的 Gmail、Drive、YouTube 和相册。",
          effort: "1 分钟",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "打开 Connected Apps", url: "https://gemini.google.com/customize/connectors" },
          steps: [
            { action: "依次授权四项关联", detail: "在正式版 Chrome（非无痕模式）打开连接设置页，点击 Google Workspace、搜索、YouTube 与相册右侧「+」。" },
            { action: "新标签页实测连通", detail: "按 Ctrl+G（Mac）/ Alt+G（Win）呼出侧栏，问「我最近一封带附件邮件的标题是什么」。" }
          ],
          verify: "侧栏能准确报出你邮箱里的真实邮件标题。"
        },
        {
          id: "chk-tasks-remote",
          title: "开启 Gemini Tasks 远程云电脑联网权限",
          summary: "自带 2 核 8G Debian 12 美国出口沙箱，可跑临时脚本与多子智能体并行调研。",
          effort: "1 分钟",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "打开 Gemini 设置", url: "https://gemini.google.com/" },
          steps: [
            { action: "打开 Task settings", detail: "登录 gemini.google.com，点击左下角「设置」→「Task settings」。" },
            { action: "开启远程电脑联网", detail: "打开「Network access for remote computer」，回到对话切至 Task 模式即可运行命令或调研。" }
          ],
          verify: "Task 模式下可以让它执行联网检索并输出到 Google Docs。"
        }
      ]
    },
    {
      id: "stage-2",
      title: "阶段二：核心开发与创作工具链配置",
      items: [
        {
          id: "chk-colab-cli",
          title: "核对 Colab 算力并配置 google-colab-cli",
          summary: "Pro 200 / Ultra 1,000–2,000 CU/月；让终端与 Agent 直接借卡、跑活、自动关机。",
          effort: "5 分钟",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "打开 Google Colab", url: "https://colab.research.google.com/" },
          steps: [
            { action: "网页核对 CU 余额", detail: "登录 colab.research.google.com，右上角连接箭头 → View resources 确认本月 CU 已到账。" },
            { action: "安装并完成全权限 OAuth 授权", detail: "安装 CLI 后运行 usage，授权页必须「全选」drive.file、Colab、Cloud 与邮箱权限防 401。", cmd: "uv tool install google-colab-cli && colab usage" },
            { action: "T4 冒烟试跑与检查残留", detail: "用低费率 T4 跑通一次验证脚本并检查无遗留会话。", cmd: "colab run --gpu T4 check_gpu.py && colab sessions" }
          ],
          verify: "colab usage 能正常返回剩余单元，且 colab sessions 列表为空。"
        },
        {
          id: "chk-colab-safety",
          title: "配置 Colab 防烧卡规则与超时停机保险丝",
          summary: "挂机发呆照样按小时扣 CU，且扣费显示有 10–30 分钟延迟。",
          effort: "3 分钟",
          tiers: ["pro", "ultra5", "ultra20"],
          steps: [
            { action: "写入 7 条防烧卡铁律", detail: "把命令页第 4 条「Colab 花钱铁律」写入 Agent 规则文件（先查 usage、A100/G4/H100 先问、禁买单元）。" },
            { action: "长任务改后台进程 + 本机兜底", detail: ">30 分钟任务在远端用 start_new_session=True 跑并写 DONE 标记，本地 30–45s 短轮询 + try/finally 兜底 stop。" },
            { action: "抢卡设间隔并错峰", detail: "脚本加 30s 间隔并在错峰时段（北京时间 6–11 点 / 14–20 点）运行，严禁短时间狂刷。" }
          ],
          verify: "Agent 执行重任务前会先报余额与型号，任务结束后自动执行 colab stop。"
        },
        {
          id: "chk-agy-orchestrator",
          title: "配置 Antigravity CLI 与规划/执行分流",
          summary: "Antigravity 与 Gemini App、AI Studio 分属不同独立池，分流可大幅拉长周配额。",
          effort: "3 分钟",
          tiers: ["pro", "ultra5", "ultra20"],
          steps: [
            { action: "检查分组余额与模型", detail: "终端运行 agy 后敲 /usage 核对 Gemini 组与 Claude/GPT 组余量，用命令查可用模型。", cmd: "agy models" },
            { action: "开启 Orchestrator 分流", detail: "桌面端 Settings > Models > Orchestrator Settings 开启分流：强模型做规划，快省模型改代码。" },
            { action: "精简全局规则与按需技能", detail: "全局规则压在一屏内，复杂流程拆到 /skills 按需加载，长任务及时 /compact。" }
          ],
          verify: "/usage 能查看双分组额度，桌面端 Orchestrator 开关处于启用状态。"
        },
        {
          id: "chk-drive-bus",
          title: "打通 Google Drive 共享总线与 gws CLI",
          summary: "把读百页 PDF、审长片丢给 AI Studio / Gemini App，方案落盘 Drive 后由 Antigravity 写代码。",
          effort: "4 分钟",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "查看 gws CLI 仓库", url: "https://github.com/googleworkspace/cli" },
          steps: [
            { action: "建立 Drive 双向同步目录", detail: "将代码仓、规范和进度文档同步进 Google Drive（Mac 也可用 Gemini 桌面端 Work 模式直读本地）。" },
            { action: "按池分工协作", detail: "调研与审片放 AI Studio 每日池，代码改动与单测放 Antigravity，两边各自落盘交接。" }
          ],
          verify: "Gemini App 与 Antigravity 均能读取同一份 Drive 方案文件。",
          caution: "Drive 不是 Git，不要让两个客户端同时写入同一个文件。"
        },
        {
          id: "chk-notebook-extensions",
          title: "安装 NotebookLM 抓取插件并建首本知识库",
          summary: "单本支持 300–600 来源，配合扩展 3 分钟灌满研报与 YouTube 播单。",
          effort: "3 分钟",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "打开 NotebookLM", url: "https://notebooklm.google.com/" },
          steps: [
            { action: "安装批量抓取扩展", detail: "在 Chrome 安装 NotebookLM Web Importer、YouTube to NotebookLM 或 NotebookLM Tools。" },
            { action: "灌入一手来源并抽事实", detail: "集中导入 20–80 份高信噪比来源，用命令页「事实抽提」提示词生成带引用编号的证据表。" }
          ],
          verify: "Notebook 内成功导入多篇网页/视频，并生成一条带可点击引用的回答或播客。"
        },
        {
          id: "chk-flow-pipeline",
          title: "跑通 Flow Ingredients 锁角与 Scenebuilder 续拍",
          summary: "先用不扣点的 Nano Banana 2 锁好角色标准脸，360p 试动作后再升 1080p/4K。",
          effort: "5 分钟",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "打开 Google Flow", url: "https://flow.google.com/" },
          steps: [
            { action: "制作三视图标准脸", detail: "在 Flow 内用 Nano Banana 2 生成正/侧/全身定妆图存入 Ingredients（每次换景从原图重传）。" },
            { action: "360p 试镜并核对 15 秒设置", detail: "挂载参考视频时确认底部显示「15 秒」与扣点数再生成，避免误选 8 秒纯图槽。" },
            { action: "续接或切镜后免费升清", detail: "同景用 Extend、切镜用 Jump To，满意后再点 1080p（≤10s 免费）或 Ultra 4K。" }
          ],
          verify: "成功出片一条角色一致的 360p 试拍短片并导出高画质成品。"
        },
        {
          id: "chk-workspace-replace",
          title: "配置 Scheduled 晨间简报并启用 Meet / Calendar",
          summary: "用内置 Workspace 权益替代第三方付费会议与预约工具。",
          effort: "3 分钟",
          tiers: ["pro", "ultra5", "ultra20"],
          steps: [
            { action: "新建每日 7:30 晨间简报", detail: "在 gemini.google.com 左侧「Scheduled」填入命令页晨间简报模板，汇总未读邮件与当日日程。" },
            { action: "启用 Meet 24h 与 Calendar 多预约页", detail: "测试 Google Meet 云录屏与 Take notes for me，在 Google Calendar 新建对外预约链接。" }
          ],
          verify: "Scheduled 列表已显示激活的定时任务，Calendar 预约页链接可正常打开。"
        }
      ]
    },
    {
      id: "stage-3",
      title: "阶段三：每月巡检与防过期",
      items: [
        {
          id: "chk-monthly-billing",
          title: "每月核对 Cloud 赠金批次与 Prepay 余额",
          summary: "确认当月 $10 / $40 / $100 赠金已自动入账，且自付余额大于 $0。",
          effort: "月检",
          tiers: ["pro", "ultra5", "ultra20"],
          steps: [
            { action: "检查赠金台账", detail: "登录 Google Cloud 结算 → 赠金页，核对本月新增批次（12 个月滚存，账单更新可能有 1 天延迟）。" },
            { action: "检查 Prepay 正余额", detail: "若使用预付费账号，确认自付余额未归零以免连带暂停赠金调用。" }
          ],
          verify: "当月新增赠金可见且可用，API Key 调用正常。"
        },
        {
          id: "chk-colab-rollover",
          title: "每月清理 Colab 僵尸会话并消耗临期 CU",
          summary: "CU 约 90 天滚存（Pro 约 600 封顶），快到期的算力拿来跑批量超分或转录。",
          effort: "月检",
          tiers: ["pro", "ultra5", "ultra20"],
          steps: [
            { action: "巡检余额与残留机器", detail: "运行命令检查是否有忘记关闭的 Colab 实例与即将满 90 天的单元。", cmd: "colab usage && colab sessions" },
            { action: "集中消化临期算力", detail: "把历史视频超分、faster-whisper 字幕或 Blender 批量渲染集中丢给 L4 消化掉。" }
          ],
          verify: "无残留运行中会话，临期 CU 已排入批处理消耗。"
        },
        {
          id: "chk-flow-burn",
          title: "月末前用完 Flow 视频点与 Flow Music 积分",
          summary: "两套积分池均按月结算，日常优先消耗每天 50 点当天清零额度。",
          effort: "月检",
          tiers: ["pro", "ultra5", "ultra20"],
          steps: [
            { action: "查看两池剩余积分", detail: "分别打开 flow.google.com 与 flowmusic.app 右上角面板核对当月剩余点数。" },
            { action: "月末集中备料", detail: "赶在重置前批量生成常用片头 BGM 曲库与空镜素材库。" }
          ],
          verify: "重置前剩余月度点数已转化为可用音频或视频素材。"
        },
        {
          id: "chk-quota-monitor",
          title: "日常监控各池余量并及时切换备用池",
          summary: "单一池触及 5h 或周上限时切到其他独立池，不中断当前工作。",
          effort: "日常",
          tiers: ["pro", "ultra5", "ultra20"],
          steps: [
            { action: "核对实时用量", detail: "在 agy CLI 敲 /usage 看分组余量，网页端访问 gemini.google.com/usage。" },
            { action: "重负载切池分流", detail: "编程池吃紧时，把资料汇总与长片审校切给 AI Studio 每日重置池或 Gemini Work 模式。" }
          ],
          verify: "触限流前完成任务转移，主流程无阻塞。"
        }
      ]
    }
  ],
  compare: {
    poolsCallout: {
      title: "核心结构：同一订阅包含 6 套独立额度池，互不划转",
      introPrefix: "各入口单独结算，实际可用项目以账号的 ",
      introLinkLabel: "one.google.com/benefits",
      introLinkUrl: "https://one.google.com/benefits",
      introSuffix: " 页面为准；云盘容量仅存文件，不影响模型上下文长度：",
      items: [
        { name: "Gemini 网页 / App", desc: "5 小时滚动刷新 + 周上限" },
        { name: "Antigravity / agy", desc: "独立 5h + 周上限（Gemini 与 Claude/GPT 分组）" },
        { name: "AI Studio 网页", desc: "每日重置免费池（100 万+ 上下文）" },
        { name: "月度 API 赠金", desc: "每月发放，12 个月滚存" },
        { name: "Colab 计算单元 (CU)", desc: "约 90 天滚存，按卡型计费" },
        { name: "Flow / Flow Music", desc: "视频池与音乐池分开扣点" }
      ]
    },
    headers: [
      "权益",
      "AI Pro · $19.99/月",
      "Ultra 5x · $99.99/月",
      "Ultra 20x · $199.99/月"
    ],
    rows: [
      {
        label: "Gemini / Antigravity",
        pro: { main: "4x 免费版 · 100 万上下文", sub: "含 Deep Research 与独立 agy 池" },
        ultra5: { main: "Pro 的 5 倍配额", sub: "优先用 Deep Think / Spark" },
        ultra20: { main: "Pro 的 20 倍配额", sub: "高频 /swarm 多 Agent 并发" }
      },
      {
        label: "API / Cloud 赠金",
        pro: { main: "$10 / 月（年 $120）", sub: "12 个月有效 · 仅主号" },
        ultra5: { main: "$40 / 月（年 $480）", sub: "12 个月有效 · 仅主号" },
        ultra20: { main: "$100 / 月（年 $1,200）", sub: "12 个月有效 · 仅主号" }
      },
      {
        label: "Colab GPU 算力",
        pro: { main: "200 CU / 月", sub: "开 T4/L4/A100/G4 · 禁 H100" },
        ultra5: { main: "1,000 CU / 月（Pro+）", sub: "全套卡含 H100 · 24h 后台 + 双 L4" },
        ultra20: { main: "2,000 CU / 月（Pro+）", sub: "全套卡含 H100 · 高并发" }
      },
      {
        label: "Google Flow 视频",
        pro: { main: "1,000 点 / 月 + 50/日", sub: "最高 1080p（≤10s 免费超分）" },
        ultra5: { main: "10,000 点 / 月 + 日刷", sub: "支持 4K 超分 · 更高 Veo 配额" },
        ultra20: { main: "25,000 点 / 月 + 日刷", sub: "支持 4K 超分 · 量产级配额" }
      },
      {
        label: "Flow Music 配乐",
        pro: { main: "10,000 点 / 月", sub: "独立积分 · Lyria 3.5 商用" },
        ultra5: { main: "10,000–30,000 点 / 月", sub: "多数实测 30,000 · 以账号页为准" },
        ultra20: { main: "30,000 点 / 月", sub: "与 Ultra 5x 配额一致" }
      },
      {
        label: "NotebookLM",
        pro: { main: "300 来源 / 本", sub: "4–5x 额度 · 无水印导出" },
        ultra5: { main: "500 来源 / 本", sub: "高并发生成 · 无水印导出" },
        ultra20: { main: "600 来源 / 本", sub: "高并发生成 · 无水印导出" }
      },
      {
        label: "Google One 云盘",
        pro: { main: "5 TB（部分 10 TB）", sub: "1+5 家庭共享（AI 仅主号）" },
        ultra5: { main: "20 TB", sub: "1+5 家庭共享 · 隐私隔离" },
        ultra20: { main: "30 TB", sub: "1+5 家庭共享 · 隐私隔离" }
      },
      {
        label: "YouTube 与生活",
        pro: { main: "YouTube Premium Lite", sub: "正式期主号 · 返现视地区" },
        ultra5: { main: "完整版 YouTube Premium", sub: "Family 或个人版视地区 · Store 10% 返现" },
        ultraSpan2: true
      },
      {
        label: "Genie 4 与自动化",
        pro: { main: "Tasks + Auto browse", sub: "2 核 8G 云电脑 · 不含 Genie 4" },
        ultra5: { main: "含 Genie 4 世界模型", sub: "Project Mariner + 高并发 Tasks" },
        ultraSpan2: true
      }
    ],
    roles: [
      {
        title: "视频 / 自媒体创作者",
        body: "先去 <code>flowmusic.app</code> 激活商用音乐池，再用 <strong>Flow</strong>（360p 试动作，Ultra 出 4K）+ <strong>Colab</strong> 挂载 Drive 跑超分、补帧与 ComfyUI。"
      },
      {
        title: "独立开发者 / Agent 玩家",
        body: "领走每月 <strong>$10/$40/$100 API 赠金</strong>并设预算上限，再配 <code>agy</code> + <code>google-colab-cli</code> + <code>gws</code> 与 Drive 共享总线。"
      },
      {
        title: "调研 / 写作 / 学习",
        body: "用 <strong>Deep Research / Tasks → Google Docs → NotebookLM</strong> 抽取带引用事实库和双人播客，配每日 7:30 晨间简报。"
      },
      {
        title: "家庭与日常办公",
        body: "去 Google One 手动打开 <strong>1+5 家庭共享</strong>，授权 Chrome Connected Apps，用 Meet 24h 与 Calendar 预约页平替付费工具。"
      }
    ],
    retired: {
      title: "已停用与旧口径提醒",
      items: [
        "<strong>Whisk 已停用</strong>：原图像混搭能力已并入 Google Flow。",
        "<strong>Jules 即将关停</strong>：已转只读并逐步迁移至 Antigravity 云端代理体系。",
        "<strong>Firebase Studio 停新注册</strong>：将于 2027-03-22 下线，原型请用 AI Studio Build，项目迁至 Antigravity。",
        "<strong>旧价口径已拆分</strong>：原 $249.99/月统一定价已拆为 Ultra 5x（$99.99/月，$40 赠金）与 Ultra 20x（$199.99/月，$100 赠金）。"
      ]
    }
  },
  playbooks: {
    workflows: [
      {
        id: "wf-1",
        title: "工作流 1：三套独立池并发 + Google Drive「共享内存总线」",
        desc: "把研究、审片与代码开发拆给不同池子，用 Drive（或 Mac Gemini Work 模式）零复制接力。",
        nodes: [
          { step: "Step 1 · 云端准备", title: "Google Drive 双向同步", desc: "代码仓、架构规则、进度文档与 skills 放入 Drive 同步目录（或用 gws CLI 读写）。" },
          { step: "Step 2 · AI Studio 每日池", title: "审长片 / 啃百页文档", desc: "丢给 AI Studio 网页端每日重置池（100 万+ 上下文），不消耗本地编程额度。" },
          { step: "Step 3 · Gemini App 独立池", title: "Deep Research + 规划", desc: "调研竞品与全网资料，在 Drive 收件箱落盘清晰方案或任务清单。" },
          { step: "Step 4 · Antigravity 编程池", title: "agy 写代码跑测试", desc: "本地 Antigravity 读取 Drive 方案改多文件、跑单测，两边再交叉 Review 代码。" }
        ],
        tip: "Drive 非 Git，勿两边同时写入同一文件；Gemini App 无法删文件；Antigravity 内开启 Orchestrator 分流更省周额度。"
      },
      {
        id: "wf-2",
        title: "工作流 2：Gemini 4 + Antigravity 三通道全自动出片闭环",
        desc: "由 Antigravity 总控：分析参考视频 → 反推提示词 → 画定妆照 → 自动选通道出片 → 配回原声 → 抽 6 帧比对。",
        nodes: [
          { step: "Step 1 · 拆片定角", title: "Gemini 4 看片 + 定妆", desc: "Antigravity 分析原片运镜节奏，生成角色定妆照（按服装特征认人，勿按左右位置）。" },
          { step: "Step 2 · 通道 A（后台直出）", title: "Gemini API（用月度赠金）", desc: "参考片 ≤10s、去音轨、先跑 360p 试构图。适合省心全自动后台轮询。" },
          { step: "Step 3 · 通道 B（网页灰模）", title: "Google Flow（用会员点数）", desc: "参考片可达 15s；真人视频先转 Depth-Anything-V2 深度灰模过审，Nano 2 免费生图。" },
          { step: "Step 4 · 通道 C & 验收", title: "外部工具 + 抽帧比对", desc: "超 15s 多人复杂换位可切外部 CLI 尾帧续写；成品配回原声并抽 6 帧并排验收。" }
        ],
        tip: "Pro 跑通流程够用（两轮调试约消耗 $6 赠金与 268 Flow 点），高频日更建议 Ultra 5x/20x。"
      },
      {
        id: "wf-3",
        title: "工作流 3：Ultra 全家桶内容生产接力（Gemini 总指挥流水线）",
        desc: "先把方案文字和定妆图锁死，再出配乐和视频，网页跑不动的大渲染丢给 Colab。",
        nodes: [
          { step: "Step 1 · 总指挥", title: "Gemini 出方案写分镜", desc: "定好 MV/短片结构、台词、镜头景别与每个工具的提示词。" },
          { step: "Step 2 · 定画面与配乐", title: "Nano Banana + Flow Music", desc: "先一次画齐所有关键帧锁脸；Flow Music (Lyria) 出整首歌并记下高潮秒数对齐镜头。" },
          { step: "Step 3 · 出片与重算", title: "Flow + Colab (L4/A100)", desc: "Flow 图生视频（或 Colab 跑 Blender 光追 / ComfyUI MiniMax H3 / FlashVSR+ 升 2K）。" },
          { step: "Step 4 · 审片与润色", title: "Gemini 看片打分 + 改稿", desc: "把初剪丢回 Gemini 挑剔审片官逐秒挑毛病，再用去 AI 味提示词润色发布文案（人工终核）。" }
        ],
        tip: "Gemini 报的秒数有时会偏差，需人眼拖进度条复核；视频生成成本最高，永远放在最后一步。"
      },
      {
        id: "wf-4",
        title: "工作流 4：Tasks / Deep Research → Docs → NotebookLM 深度蒸馏",
        desc: "适合行业调研、长文写作与课程资料整理：先多智能体并行抓全网，再在 Notebook 锁死引用出处。",
        nodes: [
          { step: "Step 1 · 并行调研", title: "Tasks / Deep Research", desc: "拉起多子智能体检索权威报告与网页，自动写出带引用的 Google Docs。" },
          { step: "Step 2 · 批量灌库", title: "Web Importer 进 Notebook", desc: "连同官方 PDF、有字幕 YouTube 播单一次灌入同一笔记本（Pro 300 / Ultra 500–600 源）。" },
          { step: "Step 3 · 事实蒸馏", title: "抽带编号事实库与提纲", desc: "先要求只基于来源提取硬数据、冲突点与反共识洞察，不直接一键代写。" },
          { step: "Step 4 · 多模态成片", title: "播客 + 幻灯片 + 成稿", desc: "Studio 一键出无水印双人播客/演讲幻灯片，同时按事实骨架回 Gemini 分段成稿。" }
        ],
        tip: "增补新来源后，已生成的播客和幻灯片不会自动更新，记得点击重新生成。"
      },
      {
        id: "wf-5",
        title: "工作流 5：轻薄本 + Antigravity + CLI 工具链",
        desc: "无需高配独显主机，在一个终端窗口内同时调度云端 A100/L4、GCP 赠金、Google Drive 与 Flow。",
        nodes: [
          { step: "CLI 1 · 算力", title: "google-colab-cli", desc: "终端调 T4/L4/A100 跑超分、Blender、MiniMax H3，跑完自动 colab stop。" },
          { step: "CLI 2 · 账单", title: "Developer Program 绑定", desc: "激活每月 $10–$100 赠金并绑定结算账号，CLI/脚本调 Gemini 与 Cloud 自动抵扣。" },
          { step: "CLI 3 · 网盘办公", title: "gws (Workspace CLI)", desc: "一条命令接管 Drive、Gmail、Docs、Sheets 大文件同步，省去折腾 rclone。" },
          { step: "CLI 4 · 媒体", title: "Browser / Flow 协作", desc: "网页端控制 15s 视频与高清超分导出，本地脚本负责切片、灰模预处理与音轨合成。" }
        ],
        tip: "大文件（>15MB）走 colab upload 代理环境易卡超时，建议 1.5MB 分片或机房直接 git clone / aria2c 拉取。"
      }
    ],
    tools: [
      {
        id: "ben-api-studio",
        cat: "api",
        title: "API 赠金与 AI Studio",
        sub: "效率工具接入 · Build 原型直出 · 视频 API 省钱调用",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "打开 AI Studio", url: "https://aistudio.google.com/" },
        tips: [
          "零代码效率联动：把 Key 填入沉浸式翻译、Cherry Studio、Chatbox、Obsidian Copilot、Pot/Bob，或接入 n8n/Dify 做定时摘要。",
          "AI Studio Build（aistudio.google.com/apps）支持用自然语言生成网页/Android 原型并一键部署 Cloud Run（替代即将下线的 Firebase Studio）。",
          "绑结算升为付费层级后，输入数据默认不再用于训练模型。"
        ],
        pitfalls: [
          "调视频模型（如 Omni 1.2 Flash）时参考片需 ≤10s 且去音轨，默认 720p 约 $1.58/条，务必先用 360p 试跑。",
          "账单余额更新有延迟，隔天再核对实际消耗；切勿把 API Key 硬编码进公开仓库。"
        ]
      },
      {
        id: "ben-colab",
        cat: "compute",
        title: "Google Colab 云端 GPU 算力",
        sub: "CLI 无人值守 · 视频超分补帧 · Blender 光追 · ComfyUI",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "打开 Colab", url: "https://colab.research.google.com/" },
        tips: [
          "批量画质修复：Real-ESRGAN 超分 + ffmpeg/RIFE 补帧 + RVM 抠像输出 ProRes 4444 .mov，20s 窗口断点续跑。",
          "Blender 光追加 --denoiser oidn 时优先用 L4（Ada RT Core 比 A100 和 T4 都省算力）；ComfyUI 用 aria2c -x 16 -s 16 拉大模型约 2–5 分钟冷启动。",
          "高频批处理：faster-whisper 10x 字幕、Qwen3-TTS 配音、MinerU PDF 转 MD、混元 3D（先去白底）与 G4 96GB 拉 321B 模型接口。"
        ],
        pitfalls: [
          "开机发呆也扣单元且延迟 10–30 分钟显现；>30 分钟任务用 start_new_session=True 后台跑 + 短轮询，>15MB 文件切 1.5MB 分片上传。",
          "严禁短时间高频狂刷抢卡，严禁代理、挖矿、直播推流或违规合成。"
        ]
      },
      {
        id: "ben-flow",
        cat: "media",
        title: "Google Flow & Flow Music",
        sub: "Ingredients 锁角色 · 深度灰模过审 · Lyria 商用配乐",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "打开 Google Flow", url: "https://flow.google.com/" },
        tips: [
          "锁角色工作流：用免费的 Nano Banana 2 生成正/侧/全身素颜照存 Ingredients，每次换景都从原图重传；Scenebuilder 中同景用 Extend、切镜用 Jump To。",
          "真人参考防退审：本地用 Depth-Anything-V2 转成深度灰模视频，在 Flow 点「+」→「视频」确认 15s 后再提交。",
          "Flow Music 按「主题/情绪/曲风/人声/BPM/乐器」六要素出歌，导出 MP3/WAV 自带商用授权。"
        ],
        pitfalls: [
          "提交前务必确认底部时长显示 15 秒，避免停在图片标签被按 8 秒纯图误扣点；Flow 自产 ≤10s 片段直接在站内免费超分。",
          "非官方 gflow-cli 仅传图且有改版/风控风险，正式产出优先走官方网页。"
        ]
      },
      {
        id: "ben-multi-pool",
        cat: "agent",
        title: "多独立池协同：Gemini App + agy + AI Studio",
        sub: "研究、长片与写代码拆分跑，周额度翻倍利用",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "查看 Gemini 用量", url: "https://gemini.google.com/usage" },
        tips: [
          "AI Studio 每日重置池专门拿来啃百页 PDF 与逐秒看长视频，Antigravity 专注改代码跑测试，彼此互不占额度。",
          "Mac 桌面端 Gemini Work 模式可直接读本地文件，MCP 配额与 Antigravity 独立。",
          "agy 常用控制：/model 切模型、/effort 调推理深度、/swarm 多智能体并发、/compact 收口上下文。"
        ],
        pitfalls: [
          "Google Drive 同步目录不能当 Git 用：切忌两端同时改同一个文件，且 Gemini App 无法直接删文件。"
        ]
      },
      {
        id: "ben-tasks-scheduled",
        cat: "agent",
        title: "Gemini Tasks 云电脑 & Scheduled 定时",
        sub: "2 核 8G Debian 12 沙箱 · 并行调研落盘 · 定时简报",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "打开 Gemini", url: "https://gemini.google.com/" },
        tips: [
          "需要美国出口测连通性、跑临时 Python 校验或拉 GitHub 仓库时，直接切到 Task 模式当轻量临时 VPS。",
          "竞品与行业调研交给 Tasks 并行子智能体直接生成带引用链接的 Google Docs，再一键喂给 NotebookLM。"
        ],
        pitfalls: [
          "Tasks 沙箱属于临时环境，重要产物及时保存进 Drive，不要在沙箱内长期存放私钥。"
        ]
      },
      {
        id: "ben-notebook",
        cat: "office",
        title: "NotebookLM 高配额研究工作室",
        sub: "300–600 来源 · 事实抽提防幻觉 · 无水印播客与幻灯片",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "打开 NotebookLM", url: "https://notebooklm.google.com/" },
        tips: [
          "长文写作闭环：先用 Web Importer 灌入 20–80 个一手来源，只抽带编号硬数据与提纲，再回 Gemini 分段成稿。",
          "支持勾选部分来源定点提问，并无水印导出双人播客（Deep Dive / Brief / Critique）或逐页可改的 PDF 幻灯片。",
          "5 小时生成满额时可点 Generate later 排入后台队列自动跑完。"
        ],
        pitfalls: [
          "读 YouTube 主要依赖视频字幕，无字幕纯画面演示会漏信息；增补新来源后，已生成的播客与幻灯片需手动重跑。"
        ]
      },
      {
        id: "ben-chrome-autobrowse",
        cat: "agent",
        title: "Chrome Auto browse & 侧栏生态协同",
        sub: "跨站比价填表 · @gemini 地址栏 · 10 标签页横评",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "打开 Connected Apps", url: "https://gemini.google.com/customize/connectors" },
        tips: [
          "点击右上角「问问 Gemini」下达多步跨站比价或加购任务，确认方案后启动，出现蓝色托管边框时可随时点接管。",
          "地址栏敲 @gemini + Tab 直接问；侧栏敲 @ 最多挂 10 个已开标签页横向对比；在 YouTube 播放页直接写时间戳摘要进 Docs/Keep。"
        ],
        pitfalls: [
          "无痕模式下侧栏协同与关联应用均不可用；遇到登录、授权或最终付款环节必须人工接管。"
        ]
      },
      {
        id: "ben-workspace",
        cat: "office",
        title: "Workspace 办公全家桶 + gws CLI",
        sub: "Meet 24h · Calendar 多预约页 · Sheets Canvas · Gems",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "查看 gws CLI 仓库", url: "https://github.com/googleworkspace/cli" },
        tips: [
          "用 Meet（24 小时会议、Drive 录屏、Take notes for me 纪要）与 Calendar 多预约页替代第三方付费 SaaS。",
          "Sheets Canvas 用自然语言生成 KPI 卡片、联动筛选器与预警行，点「批准」原地写原生公式；Gmail 侧栏回信后可一键把截止日期建档成 Docs。",
          "把固定写作规范和样稿固化成专属 Gems，与 Chrome / Skills 互补。"
        ],
        pitfalls: [
          "Sheets Build Beta 等新特性按地区灰度开放，以个人界面实际按钮显示为准。"
        ]
      },
      {
        id: "ben-genie-labs",
        cat: "media",
        title: "Project Genie (Genie 4) & Google Labs",
        sub: "Ultra 专属可走入 3D 世界 · Photos / Stitch / Pomelli",
        tiers: ["ultra5", "ultra20"],
        tips: [
          "Genie 4 支持一句话生成自带原声的互动 3D 世界，并可在漫游中途动态加物体（2–4 秒响应）；网页卡顿时可在 Colab 内用代码生成长素材。",
          "Colab 跑出的长素材先让 Gemini 按秒打分筛选高分片段再剪辑。",
          "Labs 附带 Stitch（自然语言画 UI 原型）、Pomelli（抽官网品牌色与字体出营销图）与 Photos 视频化工具。"
        ],
        pitfalls: [
          "Project Genie 仅归属 Ultra 档位，Pro 搜不到属正常情况；中途往世界里新加物体有时偏小或出现在远处。"
        ]
      },
      {
        id: "ben-storage-family",
        cat: "life",
        title: "5TB–30TB 云存储 & 1+5 家庭组",
        sub: "Colab 高速大容量挂盘 · 成员隐私隔离",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "打开家庭共享设置", url: "https://one.google.com/settings" },
        tips: [
          "直接把 Google Drive 挂载进 Colab 当素材与模型中转盘，存放高清原片、Blender 工程与 ComfyUI 成品。",
          "配合桌面同步或 gws CLI，作为多池 AI 工作流的统一云端目录。"
        ],
        pitfalls: [
          "家庭组成员共享同一总容量池，相册、邮件与文件默认互不可见；AI/开发者额度与 Pro 的 YouTube Lite 均不随家庭共享。"
        ]
      },
      {
        id: "ben-life-hardware",
        cat: "life",
        title: "生活娱乐、硬件返现与开发者回血",
        sub: "YouTube Premium · Health · Home · Store 10% · Cloud 徽章",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "打开 Google One 福利页", url: "https://one.google.com/benefits" },
        tips: [
          "核对地区福利页已激活 YouTube、Home 或 Health 后，退掉重复的个人付费订阅回血。",
          "正式付费期在受支持国家官店买 Pixel / Watch / Buds / Nest 可获 10% 商店抵用金；关联 Developer Program 可领 Cloud 技能徽章抵用金与 NVIDIA 开发者计划资格。"
        ],
        pitfalls: [
          "免费试用期下单通常不触发 Store 10% 返现；不同国家 Ultra 账号福利页差异较大，切勿未核对就默认必含 YouTube。"
        ]
      }
    ]
  },
  toolkit: {
    gpuTable: {
      headers: ["显卡", "显存", "参考费率", "最适合的场景与结论"],
      rows: [
        {
          model: "Tesla T4",
          vram: "15–16 GB",
          rate: "~1.2 CU/hr",
          fit: "秒出保底、faster-whisper 10x 字幕、轻量超分与探针；Blender 比 L4 慢 5.7 倍且总价反贵 3 倍"
        },
        {
          model: "NVIDIA L4",
          tag: "主力",
          vram: "22.5–24 GB",
          rate: "~1.9–2.3 CU/hr",
          fit: "性价首选（带 Ada RT Core）：Blender 光追、MiniMax H3、FlashVSR+ 2K 超分、Z-Image-Turbo、MinerU、混元 3D"
        },
        {
          model: "NVIDIA A100",
          vram: "40 / 80 GB",
          rate: "~8.2–11.0 CU/hr",
          fit: "无光追核心，勿跑 Blender/超分；专留给吃满 80GB 显存的多参考图 AI 视频生成"
        },
        {
          model: "NVIDIA G4",
          vram: "96 GB",
          rate: "~10 CU/hr",
          fit: "96GB 巨显存可跑 321B 开源大模型 API（~102 tok/s），缺货常见需错峰"
        },
        {
          model: "NVIDIA H100",
          tag: "Ultra",
          vram: "旗舰级",
          rate: "高费率",
          fit: "Pro 锁定不可用；Ultra 解锁全套算力与 24h 后台运行"
        }
      ]
    },
    prompts: [
      {
        id: "cmd-api-env",
        title: "1. AI Studio API 密钥安全存放（本地 .env）",
        desc: "把领取的 API Key 存入仅当前用户可读的 .env 文件，避免硬编码泄露。",
        code: `mkdir -p ~/.config/video-gen
printf 'GEMINI_API_KEY=你的_AI_Studio_API_Key\\n' > ~/.config/video-gen/.env
chmod 600 ~/.config/video-gen/.env`
      },
      {
        id: "cmd-colab-basics",
        title: "2. google-colab-cli 安装、授权与常用命令",
        desc: "首次授权务必全选 OAuth scope；跑完任务必须 stop + sessions 确认清零。",
        code: `# 安装官方 CLI（需 Python 3.12+，推荐 uv）
uv tool install google-colab-cli
uv tool update-shell

# 首次授权与日常检查
colab version
colab usage        # 查剩余 CU、实时费率与运行中机器
colab sessions     # 查有没有忘关的僵尸会话
colab stop         # 关机（指定会话加 -s <name>）

# 常用任务命令
colab new -s work --gpu L4
colab upload -s work local.py /content/local.py
colab exec -s work --timeout 900 -f remote.py
colab download -s work /content/out.mp4 ./out.mp4
colab log -s work -o record.ipynb   # 导出运行日志为笔记本复现留档
colab run --gpu T4 check_gpu.py     # 一次性借卡跑完即销毁`
      },
      {
        id: "cmd-colab-grab",
        title: "3. Colab 自动错峰抢卡脚本（含快速失败环境变量）",
        desc: "遇到 503 默认傻等 3 分钟；设 COLAB_CLI_ASSIGN_RETRIES=0 立即返回并间隔 30s 轮询。",
        code: `while true; do
  for gpu in L4 A100 G4; do
    if COLAB_CLI_ASSIGN_RETRIES=0 colab new -s fast --gpu "$gpu"; then
      echo "抢到 $gpu"
      break 2
    fi
  done
  sleep 30
done
# 建议错峰时段（北京时间）：06:00–11:00、14:00–20:00
# 进阶：可先开一台 T4 保底跑第一个任务，脚本跳过 T4 后台抢 L4（避免 412）`
      },
      {
        id: "cmd-colab-rules",
        title: "4. 贴给 Agent 的 Colab 花钱铁律规则（防烧卡）",
        desc: "贴入项目规则文件或对话首条约束 Agent 行为。",
        code: `使用 Google Colab（colab 命令行）时遵守：
1. 开机前先跑 colab usage 记余额；读不到余额就停下来问我。
2. T4、L4 可以自己开；A100、G4、H100 和高内存机器要先问我。
3. 每个任务用自己的会话名和本地记录文件（--config），只关自己开的机器，看到别的会话不要碰。
4. 先拿 1 帧或 2 秒试跑，确认没问题再跑全量。
5. 长任务的 colab exec 一律加 --timeout 900（超 30 分钟任务改用机内 start_new_session=True 后台进程 + 本地短轮询）。
6. 不管成功失败，结束必须 colab stop，再用 colab sessions 确认，10 分钟后复查一次余额。
7. 永远不要买单元。`
      },
      {
        id: "pmt-antigravity-api",
        title: "5. Antigravity 调 Gemini API 自动出片指令（用月度赠金）",
        desc: "自动去音轨、按 10 秒上限切段、先出 360p 并抽 6 帧并排比对。",
        code: `帮我用 Gemini API 的视频模型（先列出可用模型，优先 gemini-omni-1.2-flash）做一段视频：
参考视频：<原视频路径>，角色图：<定妆照路径们>，API 密钥在 <密钥文件路径>。
规则：
1. 参考视频先去掉音轨；超过 10 秒就按镜头切成 ≤10 秒的几段，每段时长 ≥ 要生成的时长；
2. 先出 360p，确认构图和动作没问题再问我要不要出高清；
3. 提示词里按服装特征绑定替换角色，写明"角色图只锁长相服装，动作和背景照原片"；
4. 用异步方式提交，轮询到完成再下载；
5. 出片后把原视频的音轨配回去，原片和成片各抽 6 帧拼图给我看；
6. 每次提交前告诉我大概花多少钱。`
      },
      {
        id: "pmt-antigravity-flow",
        title: "6. Antigravity 调 Google Flow 深度灰模出片指令（用会员点数）",
        desc: "本地 Depth-Anything-V2 转深度灰模防退审，15 秒整条直出。",
        code: `帮我用 Google Flow 出一条视频（Flow 网址：https://flow.google.com/）。
1. 先用 Depth-Anything-V2 把 <原视频路径> 转成深度灰模视频，转好告诉我，我来拖进 Flow 新项目；
2. 用浏览器打开 flow.google.com，在项目内用 Nano Banana 2 准备好单人角色图（不扣视频点数）；
3. 点「+」，先在「视频」标签挂灰模，确认底部显示 15 秒，再在「图片」标签勾单人角色图，不要挂多人合成图；
4. 先选 360p 跑一条，下载后配回原音轨，抽帧和原片对比给我看；
5. 每次提交前报一下要扣多少点、还剩多少点。`
      },
      {
        id: "pmt-notebook-facts",
        title: "7. NotebookLM「事实抽提 + 长文骨架」提示词",
        desc: "压制大模型幻觉与套话，强制每条数据附带来源引用编号。",
        code: `请严格基于本笔记本中的全部来源（禁止引入来源之外的猜测），为我整理一份长文写作事实库：
1. 【硬核数据与版本】：列出所有可验证的具体数字、定价、配额、日期与版本号，每条必须附来源引用编号。
2. 【来源冲突与边界】：指出不同来源之间说法矛盾的地方，以及各工具/方案明确做不到的限制和坑点。
3. 【3 个反共识切入点】：找出大多数人容易误解、但一手资料里明确反转的 3 个观点，配原文证据。
4. 【实战长文大纲】：基于以上事实，给出一个 4~5 节的实战型长文提纲，每一节标明「核心结论 + 对应的事实编号 + 建议做成速查表还是代码块」。`
      },
      {
        id: "pmt-workspace-ops",
        title: "8. Gemini Scheduled 晨间简报 / Sheets Canvas / Gmail 一键建档",
        desc: "日常办公全家桶最常复用的三条指令组合。",
        code: `【A. Scheduled Actions 晨间简报（每天 7:30）】
请帮我创建一个名为「晨间简报」的 Scheduled Action。从下一次北京时间早上 7:30 开始，每天执行一次。检查我过去 24 小时的 Gmail 未读邮件和今天的 Google Calendar 日程，输出一份 3 分钟能看完的晨间简报：
1. 今天必须回复或处理的紧急邮件（最多 5 条，附发件人和一句话核心诉求）
2. 今天所有会议的时间、参会人及会前要准备的资料
3. 其他低优先级通知邮件合并成一句话带过

【B. Sheets Canvas 交互式复盘面板】
基于当前表格数据，用 Sheets Canvas 生成一个交互式月度复盘面板：
1. 顶部放 4 张核心 KPI 卡片（总计、环比变化、最高项、异常项）
2. 中间加一个按「类别」和「月份」联动筛选的趋势图
3. 底部列出 Top 5 贡献项和低于均值 20% 的预警行
所有汇总绑定原表公式，后续追加新行时面板自动更新。

【C. Gmail 侧栏读信回信 + 一键建档】
先帮我总结这封邮件里对方最关心的 3 个问题，起草一封简洁礼貌的回复给我看。我确认后，再把邮件里的截止日期、交付物和负责人整理成一张表格，新建一份 Google Docs 会议议程存进 Drive。`
      },
      {
        id: "pmt-creative-4",
        title: "9. 视频与内容创作 4 连提示词：MV 接力 / 剪辑方案 / 挑剔审片 / 文案去 AI 味",
        desc: "适合 Gemini 网页/App 总指挥串联 Lyria、Nano Banana 与 Flow 的整套提示词。",
        code: `【1. 做 MV 4 步流】
我想做一条 MV，主题是：[主题]，想传达的一句话是：[金句]，横屏 16:9。按 4 步推进，每步做完停下等我确认：
1. 写 5 段情绪递进的歌词，拆成 10 到 14 个镜头（景别、动作、情绪）。
2. 我用 Lyria 出歌并告诉你副歌和高潮在第几秒后，给每个镜头分配时长，对齐鼓点。
3. 给每个镜头写一条 Nano Banana 出图提示词，主角长相、服装、色调每条都写同样的描述。
4. 给每张关键帧写一条 Flow 图生视频提示词，写清镜头怎么动、主体做什么。

【2. 看原始素材出剪辑方案】
看完我给你的这几段视频素材：[文件名]。目标：剪成一条 30 到 40 秒、能直接发的短片，观众是：[写清楚谁看]。请给我一份剪辑方案：
1. 每 2 秒给画面打一次分（1 到 10），说明扣分原因（穿帮、僵住、模糊、杂音）。
2. 只挑分数最高的片段，列出：用哪段素材的第几秒到第几秒、放在成片的什么位置、为什么。
3. 配乐方向一句话；字幕不超过 4 句，写出每句和出现的时间。
4. 列出你没看清、拿不准的地方，不许猜。

【3. 挑剔审片官】
你是很挑剔的审片官。从头到尾看完并听完 [视频文件名]。按市面上同类爆款的水准打分（满分 10），不要因为“已经比上一版好”就给高分。
1. 画面：模糊、切头、压字、错别字、穿帮、僵住。
2. 节奏：前 3 秒能不能留住人，中间哪几秒拖。
3. 声音：人声和字幕有没有错位，有没有杂音、配乐盖过人声。
优点最多 3 句，其余全写问题。按“必须改 / 建议改”排序，每条写清大概第几秒、看到或听到了什么、怎么改。

【4. 文案去 AI 味】
下面是我写的草稿。内容和数据都是对的，但读起来有“AI 味”。请改写：
1. 事实、数字、顺序一个都不许改，不许加我没写的经历和感受。
2. 像一个真人在跟朋友讲自己试出来的东西：先说看到了什么，再说判断。允许短句，允许一句话单独成段。
3. 删掉这些：对仗排比、“不是……而是……”、空泛的总结句、每段结尾的升华、“值得一提的是”“总的来说”这类连接词。
4. 小标题改成一句人话，让人看了就知道这段的结论。
5. 最后用 3 行列出：删掉了哪类句子、保留了什么、哪一处你拿不准需要我确认。`
      }
    ]
  }
};
