window.GUIDE_LOCALES = window.GUIDE_LOCALES || {};

window.GUIDE_LOCALES["en"] = {
  code: "en",
  shortLabel: "EN",
  name: "English",
  pageTitle: "Google AI Benefits Guide",
  brandTitle: "Google AI Benefits Guide",
  metaDescription: "Step-by-step claim guide and tier comparison for Google AI Pro, Ultra 5x, and Ultra 20x covering $10-$100 monthly API credits, Colab GPU units, Flow, Flow Music, NotebookLM, 1+5 family sharing, and CLI prompts.",
  ui: {
    nav: {
      claim: "Claim Steps",
      compare: "Comparison",
      playbooks: "Playbooks",
      toolkit: "CLI & Prompts"
    },
    navAria: "Primary navigation",
    tierAria: "Filter by subscription tier",
    catAria: "Filter by benefit category",
    searchPlaceholder: "Search benefits, steps, commands, or prompts...",
    searchAria: "Search content",
    searchClearAria: "Clear search",
    langAria: "Select language",
    langTitle: "Switch language",
    tiers: {
      all: "All",
      pro: "AI Pro",
      ultra5: "Ultra 5x",
      ultra20: "Ultra 20x"
    },
    cats: {
      all: "All",
      api: "API / AI Studio",
      compute: "Colab GPU",
      media: "Flow / Genie",
      agent: "Pools & Agents",
      office: "Workspace & Notes",
      life: "Storage & Perks"
    },
    emptyState: "No matching items for the current filter or search query. Clear the search box or switch back to \"All\".",
    footer: "Static single-page guide · Checklist progress, language, and theme are saved locally in your browser",
    progressFmt: "Done {done} / {total} ({pct}%)",
    nextStep: "Jump to Next",
    nextUpBadge: "Next",
    expandAll: "Expand All Steps",
    collapseAll: "Collapse All Steps",
    viewSteps: "View steps",
    hideSteps: "Hide steps",
    reset: "Reset",
    confirmReset: "Confirm reset?",
    copy: "Copy",
    copied: "Copied",
    copyFailed: "Failed",
    themeToLight: "Switch to light theme",
    themeToDark: "Switch to dark theme",
    ultraOnlyBadge: "Ultra Only",
    verifyLabel: "Done when",
    cautionLabel: "Caution",
    playbookLabels: {
      tips: "Core workflows",
      pitfalls: "Limits & gotchas"
    },
    workflowTipPrefix: "Note: ",
    sections: {
      compareTitle: "Core Benefits by Tier",
      compareSub: "Click a tier above to highlight its column",
      rolesTitle: "What to Claim First by Use Case",
      workflowsTitle: "5 Cross-Tool Workflows",
      workflowsSub: "Connect separate quota pools with Google Drive, CLI tools, and the Chrome side panel so no single pool runs dry early",
      toolPlaybooksTitle: "Per-Tool Playbooks & Limits",
      toolPlaybooksSub: "How to get the most out of each benefit after claiming, plus the boundary rules to watch",
      gpuTitle: "Colab GPU Selection & Rates",
      gpuSub: "Rates fluctuate with load. Always run colab stop when finished",
      promptsTitle: "Commands & Prompt Templates",
      promptsSub: "Click Copy in the top-right corner of any card"
    }
  },
  claimStages: [
    {
      id: "stage-1",
      title: "Stage 1: Day-One Claims & Billing Safeguards (~10 min)",
      items: [
        {
          id: "chk-benefits-audit",
          title: "Audit lifestyle and hardware perks for your account region",
          summary: "Available perks differ by country and between trial and paid periods. Check what is active on your account first.",
          effort: "1 min",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "Open Google One Benefits", url: "https://one.google.com/benefits" },
          steps: [
            { action: "Open the benefits overview", detail: "Sign in to one.google.com/benefits with the primary Gmail account that holds the subscription." },
            { action: "Activate each visible perk", detail: "Verify and enable active perks: YouTube Premium, Google Health Premium, Google Home Premium, and Google Store 10% back." }
          ],
          verify: "Eligible benefit cards for your region show Activated or Linked on the page.",
          caution: "Free trials usually do not trigger the 10% Store hardware credit, and some regions list only core AI benefits."
        },
        {
          id: "chk-api-credits",
          title: "Claim monthly $10 / $40 / $100 API credits and link billing",
          summary: "Credits arrive only after you claim them and link a billing account. Each grant is valid for 12 months on the primary account.",
          effort: "3 min",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "Open Developer Benefits", url: "https://me.developers.google.com/benefits" },
          steps: [
            { action: "Open the claim portal", detail: "Go to aistudio.google.com (Claim free API credits in the bottom-left) or me.developers.google.com/benefits (Join program → Benefits → Premium)." },
            { action: "Link Cloud Billing and enable auto-apply", detail: "Create or select a billing account, click Redeem and Continue, and check \"Always use this billing account / Auto-apply future credits\"." },
            { action: "Attach billing and store your API key", detail: "Link billing to your project at aistudio.google.com/api-keys, then save the key locally with 600 file permissions.", cmd: "mkdir -p ~/.config/video-gen && printf 'GEMINI_API_KEY=YOUR_KEY\\n' > ~/.config/video-gen/.env && chmod 600 ~/.config/video-gen/.env" }
          ],
          verify: "Cloud Billing Credits lists the Google Developer Program benefit as Available.",
          caution: "New Prepay billing accounts need at least a $5 top-up to stay positive. A $0 self-funded balance pauses service."
        },
        {
          id: "chk-billing-cap",
          title: "Set a Cloud budget alert and turn off Auto-reload",
          summary: "Stop runaway loops or high-resolution video API jobs from draining credits and charging your card.",
          effort: "2 min",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "Open Cloud Billing", url: "https://console.cloud.google.com/billing" },
          steps: [
            { action: "Turn off Auto-reload", detail: "In Google Cloud Billing settings, confirm \"Auto-reload\" is disabled." },
            { action: "Set a monthly budget threshold", detail: "Open Budgets & alerts and set a monthly alert matching your credit tier ($10 / $40 / $100)." }
          ],
          verify: "The Billing console shows an active monthly budget alert and Auto-reload is off."
        },
        {
          id: "chk-family-share",
          title: "Turn on 5TB / 20TB / 30TB 1+5 family sharing",
          summary: "Cloud storage is not shared with family members automatically. The manager must turn sharing on for up to 5 members.",
          effort: "2 min",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "Open Google One Settings", url: "https://one.google.com/settings" },
          steps: [
            { action: "Enable family sharing", detail: "Open one.google.com/settings on the primary account, expand \"Manage family settings\", and turn on \"Share Google One with your family\"." },
            { action: "Invite family members", detail: "Send up to 5 invitations (6 people total including the manager; photos, emails, and files stay private per member)." }
          ],
          verify: "Family settings shows sharing is active and invited members appear in the member list.",
          caution: "API credits, Colab CUs, and Pro YouTube Lite stay on the primary account. Family members must be 18+ for AI tools."
        },
        {
          id: "chk-flow-music",
          title: "Sign in separately to activate Flow Music Plus",
          summary: "Metered separately from Flow video points (10,000 to 30,000 pts/mo). Lyria 3.5 includes commercial usage rights.",
          effort: "1 min",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "Open Flow Music", url: "https://flowmusic.app" },
          steps: [
            { action: "Activate the music pool", detail: "Visit flowmusic.app (or flowmusic.google) and click Log in in the top-right with your subscribed primary account." },
            { action: "Test generation and export", detail: "Generate a sample track and click \"... → Download\" at the bottom to verify MP3/WAV export." }
          ],
          verify: "The top-right profile menu shows Flow Music Plus active with your monthly music credit balance."
        },
        {
          id: "chk-connectors",
          title: "Connect Chrome Gemini side-panel Connected Apps",
          summary: "Without connector authorization, the Chrome side panel cannot read your Gmail, Drive, YouTube, or Google Photos.",
          effort: "1 min",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "Open Connected Apps", url: "https://gemini.google.com/customize/connectors" },
          steps: [
            { action: "Authorize all four integrations", detail: "Open the connectors page in standard Chrome (not Incognito) and click \"+\" next to Google Workspace, Search, YouTube, and Photos." },
            { action: "Test in a new tab", detail: "Press Ctrl+G (Mac) or Alt+G (Win) to open the side panel and ask for the subject of your latest email with an attachment." }
          ],
          verify: "The side panel returns the exact subject line from your inbox."
        },
        {
          id: "chk-tasks-remote",
          title: "Turn on network access for Gemini Tasks remote computer",
          summary: "Includes a 2-vCPU, 8GB Debian 12 sandbox with US outbound access for quick scripts and parallel sub-agent research.",
          effort: "1 min",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "Open Gemini Settings", url: "https://gemini.google.com/" },
          steps: [
            { action: "Open Task settings", detail: "Sign in at gemini.google.com and click Settings (bottom-left) → Task settings." },
            { action: "Enable remote network access", detail: "Turn on \"Network access for remote computer\", then switch chat mode to Task to run commands or research." }
          ],
          verify: "In Task mode, Gemini can run web searches and write results directly to Google Docs."
        }
      ]
    },
    {
      id: "stage-2",
      title: "Stage 2: Core Developer & Creator Toolchain Setup",
      items: [
        {
          id: "chk-colab-cli",
          title: "Check Colab CU balance and install google-colab-cli",
          summary: "Pro gets 200 CU/mo and Ultra gets 1,000 to 2,000 CU/mo. The CLI lets terminals and agents allocate GPUs, run jobs, and stop cleanly.",
          effort: "5 min",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "Open Google Colab", url: "https://colab.research.google.com/" },
          steps: [
            { action: "Verify CU balance on the web", detail: "Sign in at colab.research.google.com and check Connect menu → View resources to confirm this month's CUs arrived." },
            { action: "Install CLI and grant full OAuth scopes", detail: "Install the CLI and run usage. Select ALL scopes (drive.file, Colab, Cloud, and email) on the consent screen to avoid 401 errors.", cmd: "uv tool install google-colab-cli && colab usage" },
            { action: "Smoke-test on T4 and check sessions", detail: "Run a quick verification script on a low-rate T4 and confirm no stray sessions remain.", cmd: "colab run --gpu T4 check_gpu.py && colab sessions" }
          ],
          verify: "colab usage returns your remaining compute units and colab sessions lists no active runtimes."
        },
        {
          id: "chk-colab-safety",
          title: "Set Colab spend rules and auto-stop timeouts",
          summary: "Idle runtimes keep burning CUs per hour, and usage reporting lags by 10 to 30 minutes.",
          effort: "3 min",
          tiers: ["pro", "ultra5", "ultra20"],
          steps: [
            { action: "Add the 7 Colab spend rules", detail: "Copy Prompt #4 (Colab spend rules) into your agent rules file: check usage first, ask before A100/G4/H100, and never buy extra CUs." },
            { action: "Run long jobs in background with local fallback", detail: "For jobs over 30 minutes, launch remotely with start_new_session=True and a DONE marker, poll every 30-45s locally, and stop inside try/finally." },
            { action: "Pace retries and run off-peak", detail: "Wait 30s between GPU allocation retries and run during off-peak hours (UTC 22:00-03:00 or 06:00-12:00). Never hammer the allocator." }
          ],
          verify: "Your agent reports balance and GPU type before heavy jobs and calls colab stop on completion."
        },
        {
          id: "chk-agy-orchestrator",
          title: "Configure Antigravity CLI and Orchestrator split routing",
          summary: "Antigravity has a separate quota pool from Gemini App and AI Studio. Split routing stretches your weekly limit.",
          effort: "3 min",
          tiers: ["pro", "ultra5", "ultra20"],
          steps: [
            { action: "Check pool balances and models", detail: "Run agy in your terminal, type /usage to inspect Gemini vs. Claude/GPT pool limits, and list available models.", cmd: "agy models" },
            { action: "Enable Orchestrator routing", detail: "In desktop Settings > Models > Orchestrator Settings, enable split routing so strong models plan and faster models edit code." },
            { action: "Keep global rules tight and load skills on demand", detail: "Keep global rules under one screen, move large guides into /skills loaded on demand, and run /compact on long sessions." }
          ],
          verify: "/usage displays both model-group balances and Orchestrator routing is enabled in desktop settings."
        },
        {
          id: "chk-drive-bus",
          title: "Set up Google Drive shared bus and gws CLI",
          summary: "Send 100-page PDFs and long video reviews to AI Studio or Gemini App, write plans to Drive, and build code in Antigravity.",
          effort: "4 min",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "View gws CLI Repo", url: "https://github.com/googleworkspace/cli" },
          steps: [
            { action: "Sync a shared Drive folder", detail: "Sync repos, architecture rules, and status docs to Google Drive (Mac users can also use Gemini Desktop Work mode for direct local file access)." },
            { action: "Split work by quota pool", detail: "Run research and video review in AI Studio's daily pool, write specs to Drive, and handle code edits and unit tests in Antigravity." }
          ],
          verify: "Both Gemini App and Antigravity can read the same plan file in Drive.",
          caution: "Drive is not Git. Never let two clients write to the same file at the same time."
        },
        {
          id: "chk-notebook-extensions",
          title: "Install NotebookLM importers and create your first notebook",
          summary: "Supports 300 to 600 sources per notebook. Batch extensions fill a notebook with reports and YouTube playlists in minutes.",
          effort: "3 min",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "Open NotebookLM", url: "https://notebooklm.google.com/" },
          steps: [
            { action: "Install batch importer extensions", detail: "Add NotebookLM Web Importer, YouTube to NotebookLM, or NotebookLM Tools in Chrome." },
            { action: "Ingest primary sources and extract facts", detail: "Load 20 to 80 high-signal sources into one notebook, then run the Fact Extraction prompt to build a cited evidence table." }
          ],
          verify: "Your notebook holds multiple imported articles or videos and returns an answer or podcast with clickable citations."
        },
        {
          id: "chk-flow-pipeline",
          title: "Set up Flow Ingredients character lock and Scenebuilder",
          summary: "Lock character sheets with free Nano Banana 2 images first, test motion at 360p, then upscale winners to 1080p or 4K.",
          effort: "5 min",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "Open Google Flow", url: "https://flow.google.com/" },
          steps: [
            { action: "Generate three-view character sheets", detail: "Use Nano Banana 2 inside Flow to generate front, side, and full-body sheets for Ingredients. Always re-upload the original sheet for each new scene." },
            { action: "Draft at 360p and verify the 15s setting", detail: "When attaching a reference video, verify the bottom bar shows 15s and the point cost before submitting so you do not hit an 8s image slot." },
            { action: "Chain shots and upscale for free", detail: "Use Extend for continuous action and Jump To for cuts, then export at 1080p (free up to 10s) or Ultra 4K." }
          ],
          verify: "You produce a character-consistent 360p test clip and export a high-resolution final version."
        },
        {
          id: "chk-workspace-replace",
          title: "Configure Scheduled morning briefings and Meet / Calendar",
          summary: "Replace third-party paid meeting and scheduling tools with built-in Workspace tools.",
          effort: "3 min",
          tiers: ["pro", "ultra5", "ultra20"],
          steps: [
            { action: "Create a daily 7:30 AM briefing", detail: "Open Scheduled in the gemini.google.com left sidebar and paste the Morning Briefing prompt to summarize unread emails and today's calendar." },
            { action: "Enable 24h Meet and Calendar booking pages", detail: "Test Google Meet cloud recording and Take notes for me, then create an external appointment booking link in Google Calendar." }
          ],
          verify: "Scheduled lists the active daily task and your Calendar booking link opens properly."
        }
      ]
    },
    {
      id: "stage-3",
      title: "Stage 3: Monthly Audit & Expiration Prevention",
      items: [
        {
          id: "chk-monthly-billing",
          title: "Check monthly Cloud credit grants and Prepay balance",
          summary: "Confirm this month's $10 / $40 / $100 grant posted and your self-funded balance stays above $0.",
          effort: "Monthly",
          tiers: ["pro", "ultra5", "ultra20"],
          steps: [
            { action: "Inspect the Credits ledger", detail: "Open Google Cloud Billing → Credits and confirm the new monthly batch posted (12-month rollover; statements can lag by 1 day)." },
            { action: "Check Prepay positive balance", detail: "If using a Prepay account, verify your self-funded balance is above $0 so credit spending does not pause." }
          ],
          verify: "The current month's credit batch is visible and Available, and API key calls succeed."
        },
        {
          id: "chk-colab-rollover",
          title: "Clear Colab zombie sessions and burn expiring CUs",
          summary: "CUs roll over for about 90 days (capped near 600 on Pro). Spend expiring units on batch upscaling or transcription.",
          effort: "Monthly",
          tiers: ["pro", "ultra5", "ultra20"],
          steps: [
            { action: "Inspect balance and active runtimes", detail: "Check for forgotten Colab runtimes and units nearing the 90-day mark.", cmd: "colab usage && colab sessions" },
            { action: "Queue batch jobs for expiring units", detail: "Route backlog video upscaling, faster-whisper subtitles, or Blender batch renders to an L4 runtime." }
          ],
          verify: "No stray sessions are running and expiring CUs are queued into batch jobs."
        },
        {
          id: "chk-flow-burn",
          title: "Spend Flow video and Flow Music points before month-end",
          summary: "Both pools reset monthly. Spend the 50 daily video points first each day before touching your monthly balance.",
          effort: "Monthly",
          tiers: ["pro", "ultra5", "ultra20"],
          steps: [
            { action: "Check remaining balances in both pools", detail: "Open the top-right account panels on flow.google.com and flowmusic.app to verify remaining monthly points." },
            { action: "Batch-generate reusable assets before reset", detail: "Generate stock BGM stems and B-roll clips before your monthly cycle resets." }
          ],
          verify: "Expiring monthly points are converted into reusable audio or video assets before reset."
        },
        {
          id: "chk-quota-monitor",
          title: "Monitor pool limits and switch pools before throttling",
          summary: "When one pool hits its 5-hour or weekly cap, move the task to another independent pool so work keeps moving.",
          effort: "Daily",
          tiers: ["pro", "ultra5", "ultra20"],
          steps: [
            { action: "Check live usage", detail: "Run /usage in agy CLI for coding pool balances and visit gemini.google.com/usage for web/app limits." },
            { action: "Shift heavy loads across pools", detail: "When coding pools tighten, move document synthesis and long video review to AI Studio's daily pool or Gemini Work mode." }
          ],
          verify: "Work shifts to a spare pool before rate limits block your main workflow."
        }
      ]
    }
  ],
  compare: {
    poolsCallout: {
      title: "Core structure: 6 separate quota pools in one subscription, no cross-transfers",
      introPrefix: "Each entry point meters separately. Exact availability depends on your ",
      introLinkLabel: "one.google.com/benefits",
      introLinkUrl: "https://one.google.com/benefits",
      introSuffix: " page. Cloud storage holds files only and does not expand model context length:",
      items: [
        { name: "Gemini Web / App", desc: "Rolling 5-hour refresh + weekly cap" },
        { name: "Antigravity / agy", desc: "Separate 5h + weekly cap (Gemini vs. Claude/GPT groups)" },
        { name: "AI Studio Web", desc: "Daily-reset free pool (1M+ context)" },
        { name: "Monthly API Credits", desc: "Issued monthly, 12-month rollover" },
        { name: "Colab Compute Units (CU)", desc: "~90-day rollover, metered by GPU" },
        { name: "Flow / Flow Music", desc: "Video and music points billed separately" }
      ]
    },
    headers: [
      "Benefit",
      "AI Pro · $19.99/mo",
      "Ultra 5x · $99.99/mo",
      "Ultra 20x · $199.99/mo"
    ],
    rows: [
      {
        label: "Gemini / Antigravity",
        pro: { main: "4x free tier · 1M context", sub: "Deep Research + separate agy pool" },
        ultra5: { main: "5x Pro quota", sub: "Priority Deep Think / Spark" },
        ultra20: { main: "20x Pro quota", sub: "High-frequency /swarm concurrency" }
      },
      {
        label: "API / Cloud Credits",
        pro: { main: "$10 / mo ($120/yr)", sub: "Valid 12 mo · Primary only" },
        ultra5: { main: "$40 / mo ($480/yr)", sub: "Valid 12 mo · Primary only" },
        ultra20: { main: "$100 / mo ($1,200/yr)", sub: "Valid 12 mo · Primary only" }
      },
      {
        label: "Colab GPU Compute",
        pro: { main: "200 CU / mo", sub: "T4/L4/A100/G4 · No H100" },
        ultra5: { main: "1,000 CU / mo (Pro+)", sub: "All GPUs incl. H100 · 24h run + dual L4" },
        ultra20: { main: "2,000 CU / mo (Pro+)", sub: "All GPUs incl. H100 · High concurrency" }
      },
      {
        label: "Google Flow Video",
        pro: { main: "1,000 pts / mo + 50/day", sub: "Up to 1080p (free upscale ≤10s)" },
        ultra5: { main: "10,000 pts / mo + daily", sub: "4K upscale · Higher Veo quota" },
        ultra20: { main: "25,000 pts / mo + daily", sub: "4K upscale · Production volume" }
      },
      {
        label: "Flow Music",
        pro: { main: "10,000 pts / mo", sub: "Separate pool · Lyria 3.5 commercial" },
        ultra5: { main: "10,000-30,000 pts / mo", sub: "Usually 30,000 · Check account page" },
        ultra20: { main: "30,000 pts / mo", sub: "Same quota as Ultra 5x" }
      },
      {
        label: "NotebookLM",
        pro: { main: "300 sources / notebook", sub: "4-5x quota · Watermark-free export" },
        ultra5: { main: "500 sources / notebook", sub: "High concurrency · Watermark-free" },
        ultra20: { main: "600 sources / notebook", sub: "High concurrency · Watermark-free" }
      },
      {
        label: "Google One Storage",
        pro: { main: "5 TB (10 TB on some plans)", sub: "1+5 family sharing (AI stays primary)" },
        ultra5: { main: "20 TB", sub: "1+5 family sharing · Private per member" },
        ultra20: { main: "30 TB", sub: "1+5 family sharing · Private per member" }
      },
      {
        label: "YouTube & Lifestyle",
        pro: { main: "YouTube Premium Lite", sub: "Paid term, primary · Region cashback" },
        ultra5: { main: "Full YouTube Premium", sub: "Family or individual by region · 10% Store back" },
        ultraSpan2: true
      },
      {
        label: "Genie 4 & Automation",
        pro: { main: "Tasks + Auto browse", sub: "2 vCPU / 8GB VM · Excludes Genie 4" },
        ultra5: { main: "Includes Genie 4 world model", sub: "Project Mariner + higher Tasks concurrency" },
        ultraSpan2: true
      }
    ],
    roles: [
      {
        title: "Video & Media Creators",
        body: "Activate your commercial music pool at <code>flowmusic.app</code> first, then pair <strong>Flow</strong> (test at 360p, 4K on Ultra) with <strong>Colab</strong> + Drive for upscaling, interpolation, and ComfyUI."
      },
      {
        title: "Developers & Agent Builders",
        body: "Claim your monthly <strong>$10/$40/$100 API credits</strong> and set budget caps, then wire up <code>agy</code>, <code>google-colab-cli</code>, and <code>gws</code> over a Google Drive shared bus."
      },
      {
        title: "Research, Writing & Study",
        body: "Run <strong>Deep Research / Tasks → Google Docs → NotebookLM</strong> for cited fact tables and two-host podcasts, plus a daily 7:30 AM morning briefing."
      },
      {
        title: "Family & Everyday Office",
        body: "Turn on <strong>1+5 family sharing</strong> in Google One, authorize Chrome Connected Apps, and replace paid meeting and booking tools with 24h Meet calls and Calendar booking pages."
      }
    ],
    retired: {
      title: "Retired Products & Pricing Changes",
      items: [
        "<strong>Whisk is retired</strong>. Image remix tools moved into Google Flow.",
        "<strong>Jules is winding down</strong>. It is now read-only and moving into the Antigravity cloud agent stack.",
        "<strong>Firebase Studio closed to new signups</strong>. Sunset date is 2027-03-22. Use AI Studio Build for prototypes and Antigravity for full projects.",
        "<strong>Legacy pricing split</strong>. The old $249.99/mo Ultra tier split into Ultra 5x ($99.99/mo, $40 credits) and Ultra 20x ($199.99/mo, $100 credits)."
      ]
    }
  },
  playbooks: {
    workflows: [
      {
        id: "wf-1",
        title: "Workflow 1: Three Parallel Pools + Google Drive Shared Memory Bus",
        desc: "Split research, video review, and coding across separate pools and hand off via Drive (or Mac Gemini Work mode) without copy-paste.",
        nodes: [
          { step: "Step 1 · Cloud Prep", title: "Two-way Google Drive", desc: "Sync repos, architecture rules, progress notes, and skills into a Drive folder (or read/write with gws CLI)." },
          { step: "Step 2 · AI Studio Daily Pool", title: "Long Videos & 100-Page Docs", desc: "Send heavy reading and long video reviews to AI Studio's daily 1M+ context pool without spending coding quota." },
          { step: "Step 3 · Gemini App Pool", title: "Deep Research & Planning", desc: "Research competitors and public docs, then write a clear spec or task list to your Drive inbox." },
          { step: "Step 4 · Antigravity Pool", title: "Code & Test with agy", desc: "Antigravity reads the Drive spec, edits files, runs unit tests, and cross-reviews code with Gemini App." }
        ],
        tip: "Drive is not Git. Never write to the same file from both tools at once. Gemini App cannot delete files, and Orchestrator routing in Antigravity stretches weekly limits."
      },
      {
        id: "wf-2",
        title: "Workflow 2: Gemini 4 + Antigravity 3-Channel Auto Video Loop",
        desc: "Antigravity directs the pipeline: analyze reference clip → reverse-engineer prompts → generate sheets → pick channel → re-mux audio → inspect 6 frames.",
        nodes: [
          { step: "Step 1 · Breakdown", title: "Gemini 4 Review + Sheets", desc: "Analyze camera pacing in the source clip and build character sheets (bind characters by clothing, not left/right position)." },
          { step: "Step 2 · Channel A (Async)", title: "Gemini API (Monthly Credits)", desc: "Clips ≤10s, audio stripped, draft at 360p first. Best for hands-off background polling." },
          { step: "Step 3 · Channel B (Depth Map)", title: "Google Flow (Member Points)", desc: "Supports 15s clips. Convert live-action sources to Depth-Anything-V2 grayscale depth maps first; Nano Banana 2 images cost 0 points." },
          { step: "Step 4 · Channel C & QA", title: "Fallback CLI + 6-Frame Grid", desc: "Route >15s multi-person swaps to external CLIs with tail-frame chaining, re-mux original audio, and inspect 6 frames side by side." }
        ],
        tip: "AI Pro is enough to validate the pipeline (about $6 in API credits and 268 Flow points for two test rounds). Upgrade to Ultra 5x/20x for daily volume."
      },
      {
        id: "wf-3",
        title: "Workflow 3: Ultra Production Relay (Gemini as Showrunner)",
        desc: "Lock text scripts and character sheets first, produce music and video next, and offload heavy rendering to Colab.",
        nodes: [
          { step: "Step 1 · Showrunner", title: "Script & Storyboard in Gemini", desc: "Lock the MV or short structure, dialogue, shot framing, and tool-specific prompts." },
          { step: "Step 2 · Visuals & Audio", title: "Nano Banana + Flow Music", desc: "Generate all character-locked keyframes at once, produce the song in Flow Music (Lyria), and log chorus timestamps." },
          { step: "Step 3 · Render & Compute", title: "Flow + Colab (L4/A100)", desc: "Animate keyframes in Flow, or run Blender ray tracing, ComfyUI MiniMax H3, and FlashVSR+ 2K upscaling on Colab." },
          { step: "Step 4 · Review & Polish", title: "Harsh Critic + Humanizer", desc: "Pass rough cuts through the strict critic prompt second by second, then polish captions with the humanizer prompt and verify manually." }
        ],
        tip: "Gemini timestamps can drift slightly, so scrub the timeline yourself. Video generation costs the most, so always run it last."
      },
      {
        id: "wf-4",
        title: "Workflow 4: Tasks / Deep Research → Docs → NotebookLM Distillation",
        desc: "Built for industry research, long articles, and course prep: gather sources in parallel, then lock every citation in NotebookLM.",
        nodes: [
          { step: "Step 1 · Parallel Research", title: "Tasks / Deep Research", desc: "Run parallel sub-agents across authoritative reports and sites to generate a cited Google Doc." },
          { step: "Step 2 · Batch Ingest", title: "Web Importer → NotebookLM", desc: "Load Docs, official PDFs, and captioned YouTube playlists into one notebook (Pro 300 / Ultra 500-600 sources)." },
          { step: "Step 3 · Fact Extraction", title: "Numbered Facts & Outline", desc: "Extract hard numbers, source conflicts, and contrarian insights tied to citation IDs before writing prose." },
          { step: "Step 4 · Multi-Format Output", title: "Podcast + Slides + Draft", desc: "Export watermark-free two-host podcasts and slide decks in Studio while drafting sections back in Gemini." }
        ],
        tip: "Adding new sources does not update existing podcasts or slide decks automatically. Click regenerate after adding sources."
      },
      {
        id: "wf-5",
        title: "Workflow 5: Ultrabook + Antigravity + CLI Stack",
        desc: "Control cloud A100/L4 GPUs, GCP credits, Google Drive, and Flow from one terminal without a heavy workstation GPU.",
        nodes: [
          { step: "CLI 1 · Compute", title: "google-colab-cli", desc: "Run upscaling, Blender, and MiniMax H3 on T4/L4/A100 and auto-run colab stop on exit." },
          { step: "CLI 2 · Billing", title: "Developer Program Link", desc: "Bind monthly $10-$100 credits to Cloud Billing so CLI tools and scripts deduct from credits first." },
          { step: "CLI 3 · Workspace", title: "gws (Workspace CLI)", desc: "Sync large files across Drive, Gmail, Docs, and Sheets in one command without configuring rclone." },
          { step: "CLI 4 · Media", title: "Browser / Flow Hybrid", desc: "Run 15s video generation and HD upscaling in Flow while local scripts slice clips, build depth maps, and mux audio." }
        ],
        tip: "Uploads over 15MB via colab upload can time out behind proxies. Split files into 1.5MB chunks or pull directly inside Colab via git clone or aria2c."
      }
    ],
    tools: [
      {
        id: "ben-api-studio",
        cat: "api",
        title: "API Credits & AI Studio",
        sub: "No-code tools · Build prototypes · Low-cost video API tests",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "Open AI Studio", url: "https://aistudio.google.com/" },
        tips: [
          "No-code integrations: paste your key into Immersive Translate, Cherry Studio, Chatbox, Obsidian Copilot, Pot/Bob, or n8n/Dify workflows.",
          "AI Studio Build (aistudio.google.com/apps) turns prompts into web and Android prototypes with one-click Cloud Run deploy, replacing Firebase Studio.",
          "Linking a paid Cloud Billing account moves API usage to the paid privacy tier where inputs are not used to train models."
        ],
        pitfalls: [
          "For video models such as Omni 1.2 Flash, keep reference clips ≤10s with audio stripped. Default 720p costs ~$1.58/clip, so test at 360p first.",
          "Billing credit balances update with a delay, so verify spend the next day and never hardcode API keys in public repos."
        ]
      },
      {
        id: "ben-colab",
        cat: "compute",
        title: "Google Colab Cloud GPU",
        sub: "Unattended CLI runs · Upscaling & interpolation · Blender · ComfyUI",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "Open Colab", url: "https://colab.research.google.com/" },
        tips: [
          "Batch restoration: chain Real-ESRGAN upscaling, ffmpeg/RIFE frame interpolation, and RVM matting to ProRes 4444 .mov in resumable 20s windows.",
          "Use L4 for Blender ray tracing with --denoiser oidn (Ada RT Cores beat A100 and T4 on cost); pull ComfyUI weights with aria2c -x 16 -s 16 in 2-5 min.",
          "High-throughput batch jobs: faster-whisper 10x subtitles, Qwen3-TTS voiceovers, MinerU PDF-to-MD, Hunyuan3D (remove white backgrounds first), and 321B models on 96GB G4."
        ],
        pitfalls: [
          "Idle runtimes still burn CUs and reporting lags 10-30 minutes. Run >30m jobs with start_new_session=True + short polling, and split uploads >15MB into 1.5MB chunks.",
          "Never run rapid-fire GPU retry loops, and never use Colab for proxies, mining, live streaming, or unauthorized synthesis."
        ]
      },
      {
        id: "ben-flow",
        cat: "media",
        title: "Google Flow & Flow Music",
        sub: "Ingredients character lock · Depth-map review pass · Lyria commercial audio",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "Open Google Flow", url: "https://flow.google.com/" },
        tips: [
          "Character lock: generate front/side/full-body sheets with free Nano Banana 2, save to Ingredients, and re-upload the original sheet per scene. Chain with Extend or Jump To.",
          "Live-action reference pass: convert source video locally with Depth-Anything-V2 into a grayscale depth map, attach under Video in Flow, and confirm 15s before submitting.",
          "Prompt Flow Music by 6 elements (theme, mood, genre, vocals, BPM, instruments) and export MP3/WAV with commercial rights."
        ],
        pitfalls: [
          "Confirm the bottom duration shows 15s before generating so the picker does not fall back to an 8s image slot. Flow clips ≤10s upscale for free inside Flow.",
          "Unofficial wrappers like gflow-cli handle images only and risk breakage or account flags. Use the web UI for production output."
        ]
      },
      {
        id: "ben-multi-pool",
        cat: "agent",
        title: "Multi-Pool Stack: Gemini App + agy + AI Studio",
        sub: "Split research, long video, and coding across pools to double weekly runway",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "Check Gemini Usage", url: "https://gemini.google.com/usage" },
        tips: [
          "Send 100-page PDFs and second-by-second video reviews to AI Studio's daily-reset pool while Antigravity edits code and runs tests.",
          "Mac Gemini Desktop Work mode reads local files directly and uses an MCP quota separate from Antigravity.",
          "Core agy controls: /model to switch models, /effort to tune reasoning depth, /swarm for parallel agents, and /compact to trim context."
        ],
        pitfalls: [
          "Google Drive sync folders are not Git. Never edit the same file in both apps at once, and note that Gemini App cannot delete files."
        ]
      },
      {
        id: "ben-tasks-scheduled",
        cat: "agent",
        title: "Gemini Tasks VM & Scheduled Actions",
        sub: "2 vCPU / 8GB Debian 12 sandbox · Parallel research to Docs · Daily briefings",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "Open Gemini", url: "https://gemini.google.com/" },
        tips: [
          "Switch to Task mode as a temporary VPS when you need US outbound connectivity, quick Python checks, or GitHub repo pulls.",
          "Let parallel sub-agents in Tasks run industry or competitor research straight into a cited Google Doc for NotebookLM import."
        ],
        pitfalls: [
          "Tasks sandboxes are ephemeral. Save important outputs to Drive and never leave private keys inside the VM."
        ]
      },
      {
        id: "ben-notebook",
        cat: "office",
        title: "NotebookLM High-Quota Research Studio",
        sub: "300-600 sources · Grounded fact extraction · Watermark-free podcasts & slides",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "Open NotebookLM", url: "https://notebooklm.google.com/" },
        tips: [
          "Long-form writing loop: load 20-80 primary sources with Web Importer, extract numbered facts and an outline first, then draft sections in Gemini.",
          "Select specific source checkboxes for targeted Q&A and export watermark-free two-host podcasts (Deep Dive / Brief / Critique) or editable PDF slides.",
          "When the 5-hour generation cap hits, click Generate later to queue background completion."
        ],
        pitfalls: [
          "YouTube import depends on transcripts/captions, so silent screen demos miss visual content. Regenerate podcasts and slides manually after adding new sources."
        ]
      },
      {
        id: "ben-chrome-autobrowse",
        cat: "agent",
        title: "Chrome Auto browse & Side Panel",
        sub: "Cross-site comparison & forms · @gemini omnibox · 10-tab comparison",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "Open Connected Apps", url: "https://gemini.google.com/customize/connectors" },
        tips: [
          "Click \"Ask Gemini\" in the top-right to start multi-site price checks or cart prep. Approve the plan and take over anytime when the blue control border appears.",
          "Type @gemini + Tab in the address bar, type @ in the side panel to compare up to 10 open tabs, or export timestamped YouTube summaries to Docs/Keep."
        ],
        pitfalls: [
          "Side-panel tools and Connected Apps do not work in Incognito. Take over manually for logins, permissions, and final checkout."
        ]
      },
      {
        id: "ben-workspace",
        cat: "office",
        title: "Workspace AI Suite + gws CLI",
        sub: "24h Meet · Multi-page Calendar booking · Sheets Canvas · Gems",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "View gws CLI Repo", url: "https://github.com/googleworkspace/cli" },
        tips: [
          "Replace paid SaaS with Google Meet (24h calls, Drive recording, Take notes for me) and Google Calendar external booking pages.",
          "Sheets Canvas builds KPI cards, linked filters, and anomaly rows from prompts and writes native formulas when you click Approve; Gmail side panel turns deadlines into Docs.",
          "Save recurring style guides and SOPs as custom Gems to complement Chrome and Skills."
        ],
        pitfalls: [
          "Newer buttons such as Sheets Build Beta roll out gradually by region, so check your own Workspace UI."
        ]
      },
      {
        id: "ben-genie-labs",
        cat: "media",
        title: "Project Genie (Genie 4) & Google Labs",
        sub: "Ultra-exclusive walkable 3D worlds · Photos / Stitch / Pomelli",
        tiers: ["ultra5", "ultra20"],
        tips: [
          "Genie 4 builds playable 3D worlds with audio from one prompt and injects new objects mid-run (2-4s response). Use Colab scripts for long clips if the web UI lags.",
          "Score long raw Colab recordings second by second in Gemini to pick the cleanest segments before editing.",
          "Labs also unlocks Stitch (prompt-to-UI prototypes), Pomelli (brand-matched marketing visuals), and Google Photos video tools."
        ],
        pitfalls: [
          "Project Genie is Ultra-only, so it does not appear on Pro accounts. Mid-run injected objects can spawn small or far away."
        ]
      },
      {
        id: "ben-storage-family",
        cat: "life",
        title: "5TB-30TB Cloud Storage & 1+5 Family Group",
        sub: "High-capacity Colab mount · Private per-member storage",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "Open Family Sharing", url: "https://one.google.com/settings" },
        tips: [
          "Mount Google Drive in Colab as a high-capacity transfer disk for raw video batches, Blender scenes, and ComfyUI checkpoints.",
          "Combine desktop sync or gws CLI as the shared cloud directory across all AI pools."
        ],
        pitfalls: [
          "Family members share total storage capacity while keeping photos, emails, and files private. AI/developer credits and Pro YouTube Lite stay on the primary account."
        ]
      },
      {
        id: "ben-life-hardware",
        cat: "life",
        title: "Lifestyle Perks, Hardware Cashback & Dev Credits",
        sub: "YouTube Premium · Health · Home · 10% Store back · Cloud Badges",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "Open Google One Benefits", url: "https://one.google.com/benefits" },
        tips: [
          "Once YouTube, Home, or Health activates on your regional benefits page, cancel overlapping standalone subscriptions.",
          "Paid terms in supported countries earn 10% Store credit on Pixel, Watch, Buds, and Nest; Developer Program adds Cloud Skill Badge credits and NVIDIA Developer eligibility."
        ],
        pitfalls: [
          "Free trial months usually do not earn the 10% Store credit. Regional Ultra benefits vary widely, so verify on your benefits page before assuming YouTube is included."
        ]
      }
    ]
  },
  toolkit: {
    gpuTable: {
      headers: ["GPU Model", "VRAM", "Est. Rate", "Best Fit & Notes"],
      rows: [
        {
          model: "Tesla T4",
          vram: "15-16 GB",
          rate: "~1.2 CU/hr",
          fit: "Instant fallback, faster-whisper 10x subtitles, light upscaling, smoke tests; 5.7x slower and 3x costlier than L4 in Blender"
        },
        {
          model: "NVIDIA L4",
          tag: "Primary",
          vram: "22.5-24 GB",
          rate: "~1.9-2.3 CU/hr",
          fit: "Best value (Ada RT Core): Blender ray tracing, MiniMax H3, FlashVSR+ 2K upscaling, Z-Image-Turbo, MinerU, Hunyuan3D"
        },
        {
          model: "NVIDIA A100",
          vram: "40 / 80 GB",
          rate: "~8.2-11.0 CU/hr",
          fit: "No RT cores; skip Blender and upscaling. Reserve for 80GB VRAM multi-reference AI video pipelines"
        },
        {
          model: "NVIDIA G4",
          vram: "96 GB",
          rate: "~10 CU/hr",
          fit: "96GB VRAM serves 321B open LLMs (~102 tok/s); scarce, so allocate off-peak"
        },
        {
          model: "NVIDIA H100",
          tag: "Ultra",
          vram: "Flagship",
          rate: "High rate",
          fit: "Blocked on Pro; unlocked on Ultra with full quota and 24h background runs"
        }
      ]
    },
    prompts: [
      {
        id: "cmd-api-env",
        title: "1. Store AI Studio API Key Safely (Local .env)",
        desc: "Save your claimed API key in a user-only .env file instead of hardcoding it in scripts.",
        code: `mkdir -p ~/.config/video-gen
printf 'GEMINI_API_KEY=YOUR_AI_STUDIO_API_KEY\\n' > ~/.config/video-gen/.env
chmod 600 ~/.config/video-gen/.env`
      },
      {
        id: "cmd-colab-basics",
        title: "2. google-colab-cli Install, Auth & Everyday Commands",
        desc: "Select all OAuth scopes on first login, and always run stop + sessions after any job.",
        code: `# Install official CLI (requires Python 3.12+, uv recommended)
uv tool install google-colab-cli
uv tool update-shell

# First-time auth & safety checks
colab version
colab usage        # Check remaining CUs, live rates & active runtimes
colab sessions     # Check for forgotten zombie sessions
colab stop         # Shut down runtime (pass -s <name> for named session)

# Common workflow commands
colab new -s work --gpu L4
colab upload -s work local.py /content/local.py
colab exec -s work --timeout 900 -f remote.py
colab download -s work /content/out.mp4 ./out.mp4
colab log -s work -o record.ipynb   # Export execution log as notebook
colab run --gpu T4 check_gpu.py     # Ephemeral run & auto-terminate`
      },
      {
        id: "cmd-colab-grab",
        title: "3. Colab Off-Peak GPU Retry Script (Fail-Fast Env Var)",
        desc: "Default retries stall ~3 min on 503. Set COLAB_CLI_ASSIGN_RETRIES=0 to fail fast and sleep 30s.",
        code: `while true; do
  for gpu in L4 A100 G4; do
    if COLAB_CLI_ASSIGN_RETRIES=0 colab new -s fast --gpu "$gpu"; then
      echo "Acquired $gpu"
      break 2
    fi
  done
  sleep 30
done
# Recommended off-peak windows (UTC): 22:00-03:00, 06:00-12:00
# Tip: start a T4 first for light tasks and skip T4 in the background loop for L4 (avoids 412)`
      },
      {
        id: "cmd-colab-rules",
        title: "4. Colab Spend Guardrails for Coding Agents",
        desc: "Paste into your project rules file or first prompt to prevent runaway GPU billing.",
        code: `Rules for using Google Colab (colab CLI):
1. Run \`colab usage\` before starting any VM; if balance is unreadable, stop and ask me.
2. You may start T4 or L4 autonomously; always ask before launching A100, G4, H100, or high-RAM instances.
3. Isolate each task with its own session name and \`--config\` file; only stop sessions you started.
4. Always run a 1-frame or 2-second smoke test before launching the full batch.
5. Pass \`--timeout 900\` on \`colab exec\` (for >30m jobs, use \`start_new_session=True\` remotely + short local polling).
6. Regardless of success or failure, run \`colab stop\`, verify with \`colab sessions\`, and re-check \`colab usage\` after 10 minutes.
7. Never purchase extra compute units.`
      },
      {
        id: "pmt-antigravity-api",
        title: "5. Antigravity → Gemini API Video Generation Prompt (Uses Credits)",
        desc: "Strips audio, splits clips to ≤10s, tests at 360p, re-muxes audio, and builds a 6-frame comparison grid.",
        code: `Generate a video using Gemini API video models (list available models first, prefer gemini-omni-1.2-flash):
Reference video: <video_path>, Character sheets: <image_paths>, API key file: <env_path>.
Rules:
1. Strip audio from the reference clip; if longer than 10s, split on shot cuts into ≤10s segments (each ≥ target output duration).
2. Render at 360p first; wait for my confirmation on framing and motion before rendering HD.
3. Bind character replacements by clothing and appearance traits; state explicitly: "Lock face & outfit from reference images only; follow original clip motion and background."
4. Submit asynchronously, poll until complete, and download.
5. Re-mux the original audio track onto the output and extract a 6-frame side-by-side comparison grid.
6. Report estimated cost before every submission.`
      },
      {
        id: "pmt-antigravity-flow",
        title: "6. Antigravity → Google Flow Depth-Map Prompt (Uses Flow Points)",
        desc: "Pre-processes live-action video with Depth-Anything-V2 to avoid moderation drops across 15s shots.",
        code: `Create a video in Google Flow (https://flow.google.com/):
1. Convert <video_path> into a grayscale depth video using Depth-Anything-V2 and tell me when it's ready so I can drop it into a new Flow project.
2. Open flow.google.com in the browser and prepare single-character portraits with Nano Banana 2 (0 video points).
3. Click "+", attach the depth video under the Video tab (confirm the bottom indicator shows 15s), then select single-character portraits under Images (no multi-person collages).
4. Run one 360p test first, download it, re-attach original audio, and show a frame-by-frame comparison against the source.
5. Report point cost and remaining balance before every generation.`
      },
      {
        id: "pmt-notebook-facts",
        title: "7. NotebookLM Fact Extraction & Long-Form Outline Prompt",
        desc: "Suppresses hallucinations and filler by requiring exact source citations for every data point.",
        code: `Strictly using only the sources in this notebook (no outside speculation), build a writing fact base:
1. [Hard Numbers & Versions]: List every verifiable figure, price, quota, date, and version number with its exact citation ID.
2. [Conflicts & Boundaries]: Highlight contradictions between sources plus explicit tool limitations and failure modes.
3. [3 Contrarian Insights]: Identify 3 common misconceptions disproved by primary evidence in these sources, with quotes.
4. [Actionable Outline]: Draft a 4-5 section practical article outline listing each section's takeaway, citation IDs, and whether it fits best as a comparison table or code block.`
      },
      {
        id: "pmt-workspace-ops",
        title: "8. Scheduled Morning Briefing / Sheets Canvas / Gmail-to-Docs",
        desc: "Three everyday Workspace prompts for recurring productivity.",
        code: `[A. Scheduled Actions Morning Briefing (Daily 7:30 AM)]
Create a Scheduled Action named "Morning Briefing" running daily at 7:30 AM local time. Scan unread Gmail from the past 24 hours and today's Google Calendar events, and output a 3-minute digest:
1. Urgent emails requiring reply/action today (max 5, with sender and 1-line ask)
2. Today's meetings with time, attendees, and prep notes
3. One-line rollup of low-priority notifications

[B. Sheets Canvas Interactive Monthly Dashboard]
Using the current sheet data, build an interactive monthly review dashboard with Sheets Canvas:
1. Top row: 4 KPI cards (Total, MoM change, Top performer, Anomaly)
2. Middle: trend chart with linked Category and Month filters
3. Bottom: Top 5 contributors and warning rows >20% below average
Bind all summaries to native sheet formulas so appended rows update automatically.

[C. Gmail Side-Panel Reply + Instant Agenda Doc]
Summarize the 3 main questions in this email and draft a concise, polite reply for my review. Once I confirm, extract deadlines, deliverables, and owners into a table and save a new Google Docs meeting agenda to Drive.`
      },
      {
        id: "pmt-creative-4",
        title: "9. 4-Part Creative Suite: MV Pipeline / Edit Plan / Harsh Critic / Humanizer",
        desc: "End-to-end prompts for Gemini Web/App coordinating Lyria, Nano Banana, and Flow.",
        code: `[1. 4-Step Music Video Pipeline]
I want to make a 16:9 MV about [topic] conveying [core line]. Proceed in 4 steps, pausing for confirmation after each:
1. Write 5 emotionally escalating lyric sections and split them into 10-14 shots (framing, action, mood).
2. Once I generate the song in Lyria and give you chorus/climax timestamps, assign shot durations synced to the beat.
3. Write one Nano Banana image prompt per shot keeping identical character face, outfit, and color-grading descriptions.
4. Write one Flow image-to-video prompt per keyframe specifying camera motion and subject action.

[2. Raw Footage Edit Plan]
Review these clips: [filenames]. Goal: cut a 30-40s publish-ready short for [target audience]. Give me an edit plan:
1. Score every 2-second window (1-10) and explain deductions (glitches, freezes, blur, noise).
2. Pick only top-scoring segments: list exact clip timestamps, placement in final cut, and why.
3. Suggest music direction in 1 sentence and up to 4 short subtitles with timestamps.
4. List anything unclear or uncertain; never guess.

[3. Harsh Video Critic]
Act as a strict editor. Watch and listen to [filename] start to finish. Grade (out of 10) against top-performing videos in this niche; do not inflate scores just for improving over v1:
1. Visuals: blur, cropped heads, covered text, typos, artifacts, freezes.
2. Pacing: hook strength in first 3s and any dragging mid-section.
3. Audio: voice/subtitle sync, noise, or music overpowering speech.
Max 3 sentences of praise; put everything else under "Must Fix" / "Nice to Fix" with approximate timestamps, observations, and concrete fixes.

[4. De-AI Prose Humanizer]
The draft below has accurate facts and numbers, but reads like AI. Rewrite it:
1. Do not alter any fact, number, or sequence, and do not invent experiences I didn't write.
2. Sound like a practitioner sharing real test notes with a friend: lead with observations, then judgment. Short sentences and single-line paragraphs are welcome.
3. Strip out parallelisms, "not X, but Y" cliches, generic wrap-ups, and filler transitions ("It is worth noting", "In conclusion").
4. Rewrite subheadings as plain takeaway statements.
5. End with 3 lines listing what phrasing you removed, what you preserved, and anything needing my confirmation.`
      }
    ]
  }
};
