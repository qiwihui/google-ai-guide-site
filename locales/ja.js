window.GUIDE_LOCALES = window.GUIDE_LOCALES || {};

window.GUIDE_LOCALES["ja"] = {
  code: "ja",
  shortLabel: "JA",
  name: "日本語",
  pageTitle: "Google AI 特典ガイド",
  brandTitle: "Google AI 特典ガイド",
  metaDescription: "Google AI Pro・Ultra 5x・Ultra 20x の特典受取手順とプラン比較ガイド。月次 $10–$100 API クレジット、Colab GPU、Flow、Flow Music、NotebookLM、ファミリー共有、定番 CLI コマンドを網羅。",
  ui: {
    nav: {
      claim: "取得手順",
      compare: "特典比較",
      playbooks: "活用ガイド",
      toolkit: "コマンド・プロンプト"
    },
    navAria: "メインナビゲーション",
    tierAria: "プラン別に絞り込み",
    catAria: "カテゴリ別に絞り込み",
    searchPlaceholder: "特典・手順・コマンド・プロンプトを検索...",
    searchAria: "コンテンツを検索",
    searchClearAria: "検索をクリア",
    langAria: "表示言語を選択",
    langTitle: "言語を切り替え",
    tiers: {
      all: "すべて",
      pro: "AI Pro",
      ultra5: "Ultra 5x",
      ultra20: "Ultra 20x"
    },
    cats: {
      all: "すべて",
      api: "API / AI Studio",
      compute: "Colab GPU",
      media: "Flow / Genie",
      agent: "枠分散と Agent",
      office: "Workspace・ノート",
      life: "容量・生活特典"
    },
    emptyState: "条件に一致する項目がありません。検索語をクリアするかプランを「すべて」に戻してください。",
    footer: "静的シングルページ · 進捗・言語・テーマはブラウザに自動保存されます",
    progressFmt: "完了 {done} / {total} ({pct}%)",
    nextStep: "次の手順へ",
    nextUpBadge: "次へ",
    expandAll: "すべての手順を展開",
    collapseAll: "すべての手順を折りたたむ",
    viewSteps: "手順を見る",
    hideSteps: "手順を閉じる",
    reset: "リセット",
    confirmReset: "リセットする？",
    copy: "コピー",
    copied: "コピー済み",
    copyFailed: "コピー失敗",
    themeToLight: "ライトテーマに切り替え",
    themeToDark: "ダークテーマに切り替え",
    ultraOnlyBadge: "Ultra 限定",
    verifyLabel: "完了の目安",
    cautionLabel: "注意",
    playbookLabels: {
      tips: "活用のポイント",
      pitfalls: "注意点・制限"
    },
    workflowTipPrefix: "ポイント：",
    sections: {
      compareTitle: "プラン別コア特典比較表",
      compareSub: "上のプランを選択すると該当列をハイライト表示します",
      rolesTitle: "用途別・最初に取るべき特典",
      workflowsTitle: "5 つのツール横断ワークフロー",
      workflowsSub: "Google Drive、CLI、Chrome サイドパネルで独立した利用枠をつなぎ、単一枠の枯渇を防ぎます",
      toolPlaybooksTitle: "ツール別の実践テクニックと注意点",
      toolPlaybooksSub: "取得後のコスパ最大化のコツと、見落としがちな制限・ルール",
      gpuTitle: "Colab GPU 選択ガイド",
      gpuSub: "消費レートは負荷により変動します。終了時は必ず colab stop を実行してください",
      promptsTitle: "定番コマンド・プロンプト集",
      promptsSub: "カード右上のボタンからそのままコピーできます"
    }
  },
  claimStages: [
    {
      id: "stage-1",
      title: "ステップ 1：契約当日の必須受け取りと課金ガード（約 10 分）",
      items: [
        {
          id: "chk-benefits-audit",
          title: "アカウント地域の生活・ハードウェア特典を確認する",
          summary: "国・地域やトライアル期間・本契約によって有効化できる特典が大きく異なります。",
          effort: "1 分",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "Google One 特典を開く", url: "https://one.google.com/benefits" },
          steps: [
            { action: "特典一覧ページにログイン", detail: "契約した主 Gmail アカウントで one.google.com/benefits を開きます。" },
            { action: "表示特典を順に有効化", detail: "有効化できる特典（YouTube Premium、Google Health Premium、Google Home Premium、Google Store 10% 還元）を確認してオンにします。" }
          ],
          verify: "対象地域の特典カードの状態が「有効」または「連携済み」になっています。",
          caution: "無料トライアル期間中は Store 10% 還元対象外の場合が多く、地域によっては主要 AI 項目のみ表示されます。"
        },
        {
          id: "chk-api-credits",
          title: "月次 $10 / $40 / $100 API クレジットを取得し請求設定を紐づける",
          summary: "手動で取得・請求先連携を行わないと付与されません。各付与分は 12 か月有効で主アカウント限定です。",
          effort: "3 分",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "Developer Benefits を開く", url: "https://me.developers.google.com/benefits" },
          steps: [
            { action: "取得ページを開く", detail: "aistudio.google.com（左下 Claim free API credits）または me.developers.google.com/benefits（参加 → 特典 → プレミアム）を開きます。" },
            { action: "Cloud Billing 連携と有効化", detail: "請求先アカウントを作成または選択し、Redeem and Continue を押して「常にこの請求先アカウントを使用 / Auto-apply future credits」にチェックを入れます。" },
            { action: "プロジェクトに紐づけキーを安全保存", detail: "aistudio.google.com/api-keys でプロジェクトに請求設定を紐づけ、キーを権限 600 のローカルファイルへ保存します。", cmd: "mkdir -p ~/.config/video-gen && printf 'GEMINI_API_KEY=YOUR_KEY\\n' > ~/.config/video-gen/.env && chmod 600 ~/.config/video-gen/.env" }
          ],
          verify: "Cloud Billing のクレジット画面に Google Developer Program benefit が「利用可能」と表示されます。",
          caution: "新規 Prepay（前払い）口座は有効化のため最低 $5 の事前チャージが必要です。自己残高が $0 になると利用停止します。"
        },
        {
          id: "chk-billing-cap",
          title: "Cloud 予算アラートを設定し Auto-reload をオフにする",
          summary: "スクリプトの無限ループや高解像度動画 API 呼び出しでクレジット超過後にカード課金されるのを防ぎます。",
          effort: "2 分",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "Cloud Billing を開く", url: "https://console.cloud.google.com/billing" },
          steps: [
            { action: "自動チャージをオフ", detail: "Google Cloud の請求設定で「Auto-reload（自動チャージ）」がオフになっていることを確認します。" },
            { action: "月次予算ラインを設定", detail: "Budgets & alerts を開き、当月のクレジット額（$10 / $40 / $100）に合わせて予算アラートを設定します。" }
          ],
          verify: "Billing 画面で月次予算アラートが有効になり、Auto-reload がオフになっています。"
        },
        {
          id: "chk-family-share",
          title: "5TB / 20TB / 30TB の 1+5 ファミリー共有を手動で有効化する",
          summary: "ストレージ容量は自動共有されません。管理者が手動で有効化する必要があります（最大 5 名招待）。",
          effort: "2 分",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "Google One 設定を開く", url: "https://one.google.com/settings" },
          steps: [
            { action: "ファミリー共有をオン", detail: "主アカウントで one.google.com/settings を開き、「ファミリー設定を管理」から「Google One をファミリーと共有」をオンにします。" },
            { action: "家族メンバーを招待", detail: "最大 5 名を招待します（本人を含め計 6 名。写真・メール・ドライブは互いに非公開です）。" }
          ],
          verify: "ファミリー設定画面で共有が有効になり、メンバー一覧に招待済みメンバーが表示されます。",
          caution: "API クレジット、Colab CU、Pro 版 YouTube Lite は主アカウント専用です。家族の AI 機能利用は 18 歳以上限定です。"
        },
        {
          id: "chk-flow-music",
          title: "Flow Music Plus の商用音楽枠に別途ログインして有効化する",
          summary: "Flow 動画ポイントとは完全別枠（10,000〜30,000 pt/月）。Lyria 3.5 による商用利用権が付いています。",
          effort: "1 分",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "Flow Music を開く", url: "https://flowmusic.app" },
          steps: [
            { action: "ログインして音楽枠を有効化", detail: "flowmusic.app（または flowmusic.google）を開き、右上の Log in から契約中の主アカウントでログインします。" },
            { action: "生成と書き出しを確認", detail: "サンプル曲を 1 曲生成し、下部の「... → Download」から MP3/WAV がダウンロードできるか確認します。" }
          ],
          verify: "右上プロフィールメニューに Flow Music Plus 有効状態と当月の音楽ポイント残高が表示されます。"
        },
        {
          id: "chk-connectors",
          title: "Chrome Gemini サイドパネルの Connected Apps を連携する",
          summary: "アプリ連携を許可しないと、サイドパネルから Gmail、Drive、YouTube、Google フォトを参照できません。",
          effort: "1 分",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "Connected Apps を開く", url: "https://gemini.google.com/customize/connectors" },
          steps: [
            { action: "4 項目を順に許可", detail: "通常版 Chrome（シークレットモード不可）で接続設定を開き、Google Workspace、検索、YouTube、Google フォト横の「+」をクリックします。" },
            { action: "新しいタブで接続テスト", detail: "Ctrl+G（Mac）/ Alt+G（Win）でサイドパネルを開き、「添付ファイル付き最新メールの件名は？」と尋ねて確認します。" }
          ],
          verify: "サイドパネルが受信トレイの実際のメール件名を正確に返答できます。"
        },
        {
          id: "chk-tasks-remote",
          title: "Gemini Tasks リモート仮想環境のネット接続をオンにする",
          summary: "米国出口の 2 vCPU / 8GB Debian 12 サンドボックスが付属し、一時スクリプト実行や並列リサーチが可能です。",
          effort: "1 分",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "Gemini 設定を開く", url: "https://gemini.google.com/" },
          steps: [
            { action: "Task settings を開く", detail: "gemini.google.com にログインし、左下の「設定」→「Task settings」を開きます。" },
            { action: "リモート環境のネット接続をオン", detail: "「Network access for remote computer」をオンにし、チャット画面で Task モードに切り替えて利用します。" }
          ],
          verify: "Task モードで Web 検索を実行し、Google Docs へ結果を出力できます。"
        }
      ]
    },
    {
      id: "stage-2",
      title: "ステップ 2：開発・制作ツールチェーンの連携設定",
      items: [
        {
          id: "chk-colab-cli",
          title: "Colab 計算ユニットを確認し google-colab-cli を設定する",
          summary: "Pro 200 / Ultra 1,000〜2,000 CU/月。端末や Agent から直接 GPU 確保・実行・停止を自動化できます。",
          effort: "5 分",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "Google Colab を開く", url: "https://colab.research.google.com/" },
          steps: [
            { action: "Web で CU 残高を確認", detail: "colab.research.google.com にログインし、右上接続メニュー → View resources で今月の CU 付与を確認します。" },
            { action: "CLI を導入し全 OAuth 権限を許可", detail: "導入後に usage を実行し、401 エラー防止のため認可画面で drive.file・Colab・Cloud・メール権限をすべて選択します。", cmd: "uv tool install google-colab-cli && colab usage" },
            { action: "T4 で疎通確認と残留チェック", detail: "低レートの T4 でテストスクリプトを流し、セッションが残っていないことを確認します。", cmd: "colab run --gpu T4 check_gpu.py && colab sessions" }
          ],
          verify: "colab usage で残りユニットが表示され、colab sessions が空になっています。"
        },
        {
          id: "chk-colab-safety",
          title: "Colab 課金防止ルールと自動停止セーフティを設定する",
          summary: "アイドル放置でも時間単位で CU が消費され、消費表示には 10〜30 分の遅延があります。",
          effort: "3 分",
          tiers: ["pro", "ultra5", "ultra20"],
          steps: [
            { action: "7 つの課金防止ルールを記述", detail: "コマンド集 4 番の「Colab 課金防止ルール」を Agent ルールへ記載します（usage 先行確認、A100/G4/H100 要確認、追加購入禁止）。" },
            { action: "長時間ジョブは背面実行 + 停止保護", detail: "30 分超の処理はリモート側で start_new_session=True 実行 + DONE マーカー出力にし、ローカルは 30〜45 秒ポーリング + try/finally で stop します。" },
            { action: "待機間隔とオフピーク実行を徹底", detail: "確保ループは 30 秒以上空け、オフピーク帯（日本時間 7–12 時 / 15–21 時）で実行し、短時間連打を避けます。" }
          ],
          verify: "Agent が重い処理の前に残高と GPU 名を報告し、終了後に自動で colab stop を実行します。"
        },
        {
          id: "chk-agy-orchestrator",
          title: "Antigravity CLI と設計・実装の役割分担を設定する",
          summary: "Antigravity は Gemini アプリや AI Studio とは別枠のため、役割分担すると週間上限が大幅に長持ちします。",
          effort: "3 分",
          tiers: ["pro", "ultra5", "ultra20"],
          steps: [
            { action: "グループ残量と利用可能モデルを確認", detail: "端末で agy を起動して /usage で Gemini 枠と Claude/GPT 枠を確認し、コマンドでモデル一覧を出します。", cmd: "agy models" },
            { action: "Orchestrator 分流をオン", detail: "デスクトップ版の Settings > Models > Orchestrator Settings をオンにし、設計は上位モデル・コード編集は高速モデルへ振り分けます。" },
            { action: "グローバルルール軽量化と /skills 活用", detail: "常駐ルールは 1 画面以内に抑え、専門手順は /skills へ分離して必要時に読み込み、長タスクは適宜 /compact します。" }
          ],
          verify: "/usage で 2 つのグループ枠が確認でき、デスクトップ版の Orchestrator スイッチが有効になっています。"
        },
        {
          id: "chk-drive-bus",
          title: "Google Drive 共有バスと gws CLI を接続する",
          summary: "100 ページ超の PDF 読解や長尺動画チェックは AI Studio / Gemini アプリに任せ、Drive 経由で Antigravity が実装します。",
          effort: "4 分",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "gws CLI リポジトリを見る", url: "https://github.com/googleworkspace/cli" },
          steps: [
            { action: "Drive 双方向同期フォルダを用意", detail: "リポジトリ、設計ルール、進捗ドキュメントを Google Drive と同期します（Mac 版 Gemini アプリの Work モードも活用可）。" },
            { action: "利用枠ごとに役割分担", detail: "調査・動画チェックは AI Studio 日次枠、コード変更とテストは Antigravity に振り分け、ファイル経由で引き継ぎます。" }
          ],
          verify: "Gemini アプリと Antigravity の両方から同じ Drive 上の仕様ファイルを参照できます。",
          caution: "Drive は Git ではないため、2 つのクライアントから同じファイルを同時に書き換えないでください。"
        },
        {
          id: "chk-notebook-extensions",
          title: "NotebookLM 取り込み拡張を導入し最初の知識ベースを作る",
          summary: "1 冊あたり 300〜600 ソースに対応。拡張機能を使えばレポートや YouTube 再生リストを数分で投入できます。",
          effort: "3 分",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "NotebookLM を開く", url: "https://notebooklm.google.com/" },
          steps: [
            { action: "一括取り込み拡張を追加", detail: "Chrome に NotebookLM Web Importer、YouTube to NotebookLM、または NotebookLM Tools を追加します。" },
            { action: "一次資料を投入し事実を抽出", detail: "質の高い資料 20〜80 件をまとめて投入し、コマンド集の「ファクト抽出」プロンプトで出典番号付きの証拠表を作ります。" }
          ],
          verify: "ノートブックに複数の Web 記事や動画が取り込まれ、クリック可能な出典付きの回答や音声概要を生成できます。"
        },
        {
          id: "chk-flow-pipeline",
          title: "Flow Ingredients キャラ固定と Scenebuilder 連続生成を試す",
          summary: "無料（ポイント消費なし）の Nano Banana 2 で基準顔を固定し、360p で動きを試してから 1080p/4K 化します。",
          effort: "5 分",
          tiers: ["pro", "ultra5", "ultra20"],
          link: { label: "Google Flow を開く", url: "https://flow.google.com/" },
          steps: [
            { action: "三面図の基準顔を作成", detail: "Flow 内の Nano Banana 2 で正面・側面・全身画像を作って Ingredients に保存します（場面変更時は必ず元画像を再指定）。" },
            { action: "360p 試作と 15 秒設定の確認", detail: "参照動画を載せる際は下部に「15 秒」と消費ポイントが表示されていることを確認してから生成し、8 秒静止画枠での誤消費を防ぎます。" },
            { action: "延長・場面転換後に高画質化", detail: "同一カット延長は Extend、別カットは Jump To を使い、納得後に 1080p（10 秒以下無料）または Ultra 4K へ上げます。" }
          ],
          verify: "キャラクターが一貫した 360p テスト動画を生成し、高画質版を書き出せます。"
        },
        {
          id: "chk-workspace-replace",
          title: "Scheduled 朝刊ブリーフィングと Meet / Calendar を設定する",
          summary: "内蔵の Workspace 特典を活用し、有料の Web 会議や日程調整 SaaS を置き換えます。",
          effort: "3 分",
          tiers: ["pro", "ultra5", "ultra20"],
          steps: [
            { action: "毎朝 7:30 の定期要約を登録", detail: "gemini.google.com 左側「Scheduled」にコマンド集の朝刊テンプレートを入れ、未読メールと当日予定を自動要約させます。" },
            { action: "Meet 24h と Calendar 予約ページを試用", detail: "Google Meet のクラウド録画・Take notes for me と、Google Calendar の外部向け予約ページ作成を確認します。" }
          ],
          verify: "Scheduled 一覧に定期タスクが有効表示され、Calendar 予約ページ URL を開けます。"
        }
      ]
    },
    {
      id: "stage-3",
      title: "ステップ 3：毎月の定期点検と失効防止",
      items: [
        {
          id: "chk-monthly-billing",
          title: "毎月の Cloud クレジット付与と Prepay 残高を確認する",
          summary: "当月分の $10 / $40 / $100 クレジットが自動付与され、自己残高が $0 を超えているか確認します。",
          effort: "月次点検",
          tiers: ["pro", "ultra5", "ultra20"],
          steps: [
            { action: "クレジット台帳を確認", detail: "Google Cloud 請求 → クレジット画面で今月の新規付与を確認します（12 か月繰越可。反映に 1 日ほど遅れる場合があります）。" },
            { action: "Prepay 残高のプラス維持を確認", detail: "前払い口座を使っている場合、自己残高が $0 になってクレジット利用まで止まっていないか確認します。" }
          ],
          verify: "当月の新規クレジットが利用可能として表示され、API Key が正常に動作します。"
        },
        {
          id: "chk-colab-rollover",
          title: "Colab のゾンビセッション掃除と期限間近 CU の消化",
          summary: "CU は約 90 日繰越（Pro 上限約 600）。失効前のユニットは一括高画質化や文字起こしに使い切ります。",
          effort: "月次点検",
          tiers: ["pro", "ultra5", "ultra20"],
          steps: [
            { action: "残高と消し忘れインスタンスを点検", detail: "コマンドを実行し、停止し忘れたセッションや 90 日期限が近いユニットの有無を確認します。", cmd: "colab usage && colab sessions" },
            { action: "余剰計算力をバッチ処理で消化", detail: "過去の動画アップスケール、faster-whisper 字幕付け、Blender 一括レンダリングを L4 にまとめて投入します。" }
          ],
          verify: "実行中セッションが残っておらず、期限間近の CU をバッチ処理へ割り当て済みです。"
        },
        {
          id: "chk-flow-burn",
          title: "月末リセット前に Flow 動画・Flow Music のポイントを使い切る",
          summary: "両プールとも月単位リセットです。普段は毎日 50 ポイントの当日消滅分から優先して使います。",
          effort: "月次点検",
          tiers: ["pro", "ultra5", "ultra20"],
          steps: [
            { action: "両プールの残ポイントを確認", detail: "flow.google.com と flowmusic.app の右上プロフィール画面から当月の残りポイントを確認します。" },
            { action: "月末前の素材ストック", detail: "リセット前にオープニング用 BGM ライブラリや汎用インサート動画を一括生成して保存します。" }
          ],
          verify: "リセット前に余剰ポイントを利用可能な音声・動画素材へ変換できました。"
        },
        {
          id: "chk-quota-monitor",
          title: "各利用枠の残量を監視し上限到達時は別枠へ逃がす",
          summary: "1 つの枠が 5 時間制限や週間上限に達しても、独立した別枠へ切り替えて作業を止めません。",
          effort: "日常",
          tiers: ["pro", "ultra5", "ultra20"],
          steps: [
            { action: "リアルタイム使用量を確認", detail: "agy CLI で /usage を実行してグループ残量を確認し、Web 版は gemini.google.com/usage で見ます。" },
            { action: "高負荷タスクの枠分散", detail: "開発枠が逼迫したら、資料整理や長尺動画レビューを AI Studio 日次枠や Gemini Work モードへ切り替えます。" }
          ],
          verify: "制限到達前にタスクを切り替え、メイン作業をブロックせず継続できています。"
        }
      ]
    }
  ],
  compare: {
    poolsCallout: {
      title: "基本構造：1 つの契約に「独立した 6 つの利用枠」が含まれ、相互流用不可",
      introPrefix: "入口ごとに個別計算され、提供項目はアカウントの ",
      introLinkLabel: "one.google.com/benefits",
      introLinkUrl: "https://one.google.com/benefits",
      introSuffix: " が基準になります（クラウド容量はファイル保存専用でモデルのコンテキスト長には影響しません）：",
      items: [
        { name: "Gemini Web / アプリ", desc: "5 時間ローリング更新 + 週間上限" },
        { name: "Antigravity / agy", desc: "独立 5h + 週間上限（Gemini 枠と Claude/GPT 枠が別）" },
        { name: "AI Studio Web", desc: "毎日リセットの無料枠（100 万+ コンテキスト）" },
        { name: "月次 API クレジット", desc: "毎月付与、12 か月間繰越可" },
        { name: "Colab 計算ユニット (CU)", desc: "約 90 日繰越、GPU 別に時間課金" },
        { name: "Flow / Flow Music", desc: "動画枠と音楽枠は別々に消費" }
      ]
    },
    headers: [
      "特典項目",
      "AI Pro · $19.99/月",
      "Ultra 5x · $99.99/月",
      "Ultra 20x · $199.99/月"
    ],
    rows: [
      {
        label: "Gemini / Antigravity",
        pro: { main: "無料版の 4 倍 · 100 万コンテキスト", sub: "Deep Research + 独立 agy 枠" },
        ultra5: { main: "Pro の 5 倍の枠", sub: "Deep Think / Spark 優先利用" },
        ultra20: { main: "Pro の 20 倍の枠", sub: "高頻度 /swarm マルチ Agent 並列" }
      },
      {
        label: "API / Cloud クレジット",
        pro: { main: "$10 / 月（年 $120）", sub: "12 か月有効 · 主アカウント限定" },
        ultra5: { main: "$40 / 月（年 $480）", sub: "12 か月有効 · 主アカウント限定" },
        ultra20: { main: "$100 / 月（年 $1,200）", sub: "12 か月有効 · 主アカウント限定" }
      },
      {
        label: "Colab GPU 計算力",
        pro: { main: "200 CU / 月", sub: "T4/L4/A100/G4 可 · H100 不可" },
        ultra5: { main: "1,000 CU / 月（Pro+）", sub: "H100 含む全 GPU · 24h 実行 + L4×2" },
        ultra20: { main: "2,000 CU / 月（Pro+）", sub: "H100 含む全 GPU · 高並列対応" }
      },
      {
        label: "Google Flow 動画",
        pro: { main: "1,000 pt / 月 + 50/日", sub: "最大 1080p（≤10s 無料高画質化）" },
        ultra5: { main: "10,000 pt / 月 + 日次更新", sub: "4K 高画質化対応 · 上位 Veo 枠" },
        ultra20: { main: "25,000 pt / 月 + 日次更新", sub: "4K 高画質化対応 · 量産向け枠" }
      },
      {
        label: "Flow Music 音楽",
        pro: { main: "10,000 pt / 月", sub: "独立枠 · Lyria 3.5 商用利用可" },
        ultra5: { main: "10,000〜30,000 pt / 月", sub: "実測多くは 30,000 · 画面要確認" },
        ultra20: { main: "30,000 pt / 月", sub: "Ultra 5x と共通枠" }
      },
      {
        label: "NotebookLM",
        pro: { main: "300 ソース / 冊", sub: "4〜5x 枠 · 透かしなし出力" },
        ultra5: { main: "500 ソース / 冊", sub: "高並列生成 · 透かしなし出力" },
        ultra20: { main: "600 ソース / 冊", sub: "高並列生成 · 透かしなし出力" }
      },
      {
        label: "Google One 容量",
        pro: { main: "5 TB（一部 10 TB）", sub: "1+5 家族共有（AI は主アカウントのみ）" },
        ultra5: { main: "20 TB", sub: "1+5 家族共有 · プライバシー分離" },
        ultra20: { main: "30 TB", sub: "1+5 家族共有 · プライバシー分離" }
      },
      {
        label: "YouTube と生活特典",
        pro: { main: "YouTube Premium Lite", sub: "本契約の主アカウント · 還元は地域差あり" },
        ultra5: { main: "通常版 YouTube Premium", sub: "Family または個人版（地域差）· Store 10% 還元" },
        ultraSpan2: true
      },
      {
        label: "Genie 4 と自動化",
        pro: { main: "Tasks + Auto browse", sub: "2vCPU / 8GB 環境 · Genie 4 非対応" },
        ultra5: { main: "Genie 4 世界モデル対応", sub: "Project Mariner + 高並列 Tasks" },
        ultraSpan2: true
      }
    ],
    roles: [
      {
        title: "動画・SNS クリエイター",
        body: "まず <code>flowmusic.app</code> で商用音楽枠を有効化し、次に <strong>Flow</strong>（360p 試作、Ultra は 4K）+ <strong>Colab</strong>（Drive マウントで高画質化・補間・ComfyUI）を回します。"
      },
      {
        title: "個人開発者・Agent ユーザー",
        body: "毎月の <strong>$10/$40/$100 API クレジット</strong>を取得して予算上限を設定し、<code>agy</code> + <code>google-colab-cli</code> + <code>gws</code> を Drive 共有バスで連携させます。"
      },
      {
        title: "リサーチ・執筆・学習",
        body: "<strong>Deep Research / Tasks → Google Docs → NotebookLM</strong> で引用番号付きの事実ベースと音声概要を作成し、毎朝 7:30 のブリーフィングを設定します。"
      },
      {
        title: "家族・日常のオフィス業務",
        body: "Google One で <strong>1+5 ファミリー共有</strong>を手動でオンにし、Chrome Connected Apps を許可。Meet 24 時間通話と Calendar 予約ページで有料ツールを代替します。"
      }
    ],
    retired: {
      title: "終了済み・旧仕様の注意点",
      items: [
        "<strong>Whisk は終了</strong>：画像ミックス機能は Google Flow へ統合されました。",
        "<strong>Jules は終了予定</strong>：読み取り専用へ移行し、Antigravity クラウド Agent 基盤へ順次統合されています。",
        "<strong>Firebase Studio 新規停止</strong>：2027-03-22 に終了予定。試作は AI Studio Build、本格開発は Antigravity を使用してください。",
        "<strong>旧価格体系の分割</strong>：従来の $249.99/月プランは Ultra 5x（$99.99/月・$40 クレジット）と Ultra 20x（$199.99/月・$100 クレジット）に分割されました。"
      ]
    }
  },
  playbooks: {
    workflows: [
      {
        id: "wf-1",
        title: "ワークフロー 1：3 つの独立枠並列 + Google Drive「共有メモリバス」",
        desc: "調査・動画確認・コード実装を別々の利用枠に分け、Drive（または Mac 版 Gemini Work モード）でコピーなしに引き継ぎます。",
        nodes: [
          { step: "Step 1 · クラウド準備", title: "Google Drive 双方向同期", desc: "リポジトリ、設計ルール、進捗ファイル、skills を Drive 同期ディレクトリに置きます（または gws CLI で読み書き）。" },
          { step: "Step 2 · AI Studio 日次枠", title: "長尺動画・100 ページ読解", desc: "毎日リセットの AI Studio Web 枠（100 万+ コンテキスト）へ回し、開発用枠を消費しません。" },
          { step: "Step 3 · Gemini アプリ枠", title: "Deep Research + 設計", desc: "競合調査と全体資料検索を行い、明確な設計書やタスクリストを Drive に出力します。" },
          { step: "Step 4 · Antigravity 開発枠", title: "agy で実装・テスト", desc: "ローカルの Antigravity が Drive の設計を読み込んで複数ファイルを編集・テストし、相互レビューします。" }
        ],
        tip: "Drive は Git ではないため両側から同時編集しないでください（Gemini アプリはファイル削除不可）。Antigravity で Orchestrator 分流をオンにすると週間上限が節約できます。"
      },
      {
        id: "wf-2",
        title: "ワークフロー 2：Gemini 4 + Antigravity 3 ルート全自動動画制作ループ",
        desc: "Antigravity が全体を統括：参照動画解析 → プロンプト逆算 → 設定画生成 → 最適ルート出稿 → 元音声合成 → 6 コマ比較検収。",
        nodes: [
          { step: "Step 1 · 解析と作画", title: "Gemini 4 動画解析 + 設定画", desc: "元動画のカメラワークとテンポを解析し、設定画を生成（左右の位置ではなく服装の特徴で人物を紐づけます）。" },
          { step: "Step 2 · ルート A（API）", title: "Gemini API（月次クレジット）", desc: "参照動画 ≤10 秒・音声除去・360p 試作。完全自動のバックグラウンド非同期ポーリングに最適です。" },
          { step: "Step 3 · ルート B（Flow）", title: "Google Flow（会員ポイント）", desc: "15 秒参照に対応。実写動画は Depth-Anything-V2 で深度グレースケール化して審査落ちを防ぎ、Nano 2 で無料画像生成。" },
          { step: "Step 4 · ルート C & 検収", title: "外部ツール + 6 フレーム比較", desc: "15 秒超や複数人の複雑な動きは外部 CLI で最終フレームから延長し、完成後に元音声を戻して 6 コマ並べて確認。" }
        ],
        tip: "Pro でも一通りの検証は十分回せます（2 ラウンドの調整で約 $6 クレジットと 268 Flow ポイントを消費）。毎日の高頻度制作には Ultra 5x/20x を推奨します。"
      },
      {
        id: "wf-3",
        title: "ワークフロー 3：Ultra フル活用コンテンツ制作ライン（Gemini 総監督）",
        desc: "先に台本テキストと設定画を確定させてから BGM と動画を作り、Web で重い処理は Colab へ逃がします。",
        nodes: [
          { step: "Step 1 · 総監督", title: "Gemini で構成・絵コンテ作成", desc: "MV やショート動画の全体構成、セリフ、ショット割り、各ツール向けのプロンプトを確定します。" },
          { step: "Step 2 · 画面と音", title: "Nano Banana + Flow Music", desc: "全キーフレームを一括生成して顔を統一。Flow Music (Lyria) で曲を作りサビの秒数にカットを合わせます。" },
          { step: "Step 3 · 映像化と重演算", title: "Flow + Colab (L4/A100)", desc: "Flow で画像から動画化（重い Blender レイトレ、ComfyUI MiniMax H3、FlashVSR+ 2K 化は Colab へ）。" },
          { step: "Step 4 · 検品と仕上げ", title: "Gemini 採点 + 投稿文調整", desc: "仮編集を Gemini 辛口レビュアーで秒単位チェックし、脱 AI 文体プロンプトで投稿文案を磨きます（最後は人間が確認）。" }
        ],
        tip: "Gemini が報告する秒数はズレることがあるため、必ず目視でシークバーを確認してください。動画生成は最もコストが高いため常に最終工程に置きます。"
      },
      {
        id: "wf-4",
        title: "ワークフロー 4：Tasks / Deep Research → Docs → NotebookLM 蒸留",
        desc: "業界調査、長文執筆、教材整理向け：まず並列エージェントでネット情報を集め、NotebookLM で出典根拠を固定します。",
        nodes: [
          { step: "Step 1 · 並列調査", title: "Tasks / Deep Research", desc: "複数のサブエージェントで一次レポートや Web 記事を調査し、出典リンク付きの Google Docs を自動生成します。" },
          { step: "Step 2 · 一括取り込み", title: "Web Importer → NotebookLM", desc: "公式 PDF や字幕付き YouTube 再生リストもまとめて 1 冊へ投入（Pro 300 / Ultra 500–600 ソース）。" },
          { step: "Step 3 · ファクト抽出", title: "出典番号付きデータ表と構成", desc: "丸投げの代筆を避け、ソース根拠のある数値・矛盾点・常識を覆す論点だけを抽出させます。" },
          { step: "Step 4 · マルチ出力", title: "音声 + スライド + 本稿執筆", desc: "Studio で透かしなし 2 人掛け合い音声とスライドを作りつつ、構成に沿って Gemini で章ごとに執筆します。" }
        ],
        tip: "ソースを後から追加しても、生成済みの音声概要やスライドは自動更新されないため、忘れずに再生成を押してください。"
      },
      {
        id: "wf-5",
        title: "ワークフロー 5：モバイルノート + Antigravity + CLI ツールチェーン",
        desc: "ハイスペック GPU 機がなくても、1 つのターミナルからクラウドの A100/L4、GCP クレジット、Google Drive、Flow を同時に制御できます。",
        nodes: [
          { step: "CLI 1 · 計算力", title: "google-colab-cli", desc: "端末から T4/L4/A100 を呼び出して高画質化・Blender・MiniMax H3 を回し、完了後に自動で colab stop。" },
          { step: "CLI 2 · 請求連携", title: "Developer Program 連携", desc: "月次 $10–$100 クレジットを有効化して Billing へ紐づけ、CLI やスクリプトからの Gemini / Cloud 利用を自動相殺。" },
          { step: "CLI 3 · Drive 業務", title: "gws (Workspace CLI)", desc: "コマンド 1 本で Drive、Gmail、Docs、Sheets の大容量ファイルを同期でき、rclone 設定の手間を省けます。" },
          { step: "CLI 4 · メディア", title: "ブラウザ / Flow 連携", desc: "15 秒動画生成と高画質書き出しは Web 版で行い、ローカルスクリプトが動画分割・深度マップ化・音声合成を担当。" }
        ],
        tip: "15MB 超のファイルをプロキシ環境から colab upload するとタイムアウトしやすいため、1.5MB 分割またはリモート側で git clone / aria2c 取得を推奨します。"
      }
    ],
    tools: [
      {
        id: "ben-api-studio",
        cat: "api",
        title: "API クレジットと AI Studio",
        sub: "外部ツール連携 · Build 試作直出し · 動画 API 節約術",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "AI Studio を開く", url: "https://aistudio.google.com/" },
        tips: [
          "ノーコード効率連携：翻訳拡張、Cherry Studio、Chatbox、Obsidian Copilot、Pot/Bob にキーを設定したり、n8n/Dify で定期要約を組めます。",
          "AI Studio Build（aistudio.google.com/apps）では自然言語で Web/Android プロトタイプを作り Cloud Run へ直接公開可能（終了予定の Firebase Studio 代替）。",
          "有料請求アカウントを紐づけると、入力データはデフォルトでモデル学習に使われなくなります。"
        ],
        pitfalls: [
          "動画モデル（Omni 1.2 Flash 等）は参照動画 ≤10 秒かつ音声除去が必須です。既定の 720p は約 $1.58/本かかるため、必ず 360p でテストしてください。",
          "請求残高の反映にはラグがあるため翌日に実消費を確認し、API Key を公開リポジトリへ絶対にコミットしないでください。"
        ]
      },
      {
        id: "ben-colab",
        cat: "compute",
        title: "Google Colab クラウド GPU",
        sub: "CLI 無人実行 · 高画質化・補間 · Blender 光線追跡 · ComfyUI",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "Colab を開く", url: "https://colab.research.google.com/" },
        tips: [
          "一括画質修復：Real-ESRGAN 超解像 + ffmpeg/RIFE フレーム補間 + RVM 背景抜きで ProRes 4444 .mov 出力（20 秒単位で再開可能）。",
          "Blender レイトレで --denoiser oidn を使う場合は L4（Ada RT Core 搭載）が A100 や T4 より高コスパ。ComfyUI は aria2c -x 16 -s 16 で約 2〜5 分起動。",
          "バッチ用途：faster-whisper 10 倍速字幕、Qwen3-TTS 音声合成、MinerU PDF→MD、Hunyuan3D（先に白背景除去）、G4 96GB で 321B モデル推論。"
        ],
        pitfalls: [
          "起動したまま放置しても時間課金され、反映には 10〜30 分遅れがあります。30 分超のジョブは start_new_session=True 背面実行 + 短時間ポーリング、15MB 超は 1.5MB 分割推奨。",
          "短時間の高速リトライ連打、プロキシ用途、マイニング、ライブ配信、規約違反の合成は厳禁です。"
        ]
      },
      {
        id: "ben-flow",
        cat: "media",
        title: "Google Flow & Flow Music",
        sub: "Ingredients キャラ固定 · 深度グレースケール · Lyria 商用音楽",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "Google Flow を開く", url: "https://flow.google.com/" },
        tips: [
          "キャラ固定フロー：無料の Nano Banana 2 で正面・側面・全身の基準画を Ingredients に保存し、毎回元画像から指定。Scenebuilder は同一場面なら Extend、場面転換は Jump To を使用。",
          "実写参照の審査回避：ローカルで Depth-Anything-V2 により深度グレースケール動画へ変換し、Flow の「+」→「動画」で 15 秒表示を確認して投入。",
          "Flow Music は「テーマ・ムード・ジャンル・ボーカル・BPM・楽器」の 6 要素で指示し、商用利用可能な MP3/WAV を書き出せます。"
        ],
        pitfalls: [
          "実行前に必ず下部の尺表示が 15 秒になっているか確認してください（画像タブのままだと 8 秒画像枠として誤消費されます）。Flow 生成の 10 秒以下クリップはサイト内で無料高画質化可能。",
          "非公式の gflow-cli は画像送信のみで仕様変更や制限リスクがあるため、本番制作は公式 Web UI を優先してください。"
        ]
      },
      {
        id: "ben-multi-pool",
        cat: "agent",
        title: "マルチ枠併用：Gemini アプリ + agy + AI Studio",
        sub: "調査・動画チェック・コーディングを分け、週間利用枠を倍増させる",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "Gemini 使用量を見る", url: "https://gemini.google.com/usage" },
        tips: [
          "AI Studio の日次リセット枠に 100 ページ超の PDF や長尺動画の秒単位確認を任せ、Antigravity はコード変更とテストに専念させると互いの枠を食い合いません。",
          "Mac デスクトップ版 Gemini Work モードはローカルファイルを直接読め、MCP 枠も Antigravity とは独立しています。",
          "agy の定番コマンド：/model でモデル切替、/effort で推論深度調整、/swarm でマルチ Agent 並列、/compact でコンテキスト整理。"
        ],
        pitfalls: [
          "Google Drive 同期フォルダを Git 代わりに使わないでください。両側から同時編集は厳禁で、Gemini アプリからはファイル削除もできません。"
        ]
      },
      {
        id: "ben-tasks-scheduled",
        cat: "agent",
        title: "Gemini Tasks 仮想環境 & Scheduled 定期実行",
        sub: "2 vCPU / 8GB Debian 12 サンドボックス · 並列調査出力 · 定時ブリーフィング",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "Gemini を開く", url: "https://gemini.google.com/" },
        tips: [
          "米国出口での接続確認、一時 Python スクリプトの検証、GitHub リポジトリ取得などを行いたいときは Task モードを軽量な一時 VPS として使えます。",
          "競合・業界調査を Tasks の並列サブエージェントに任せ、出典リンク付き Google Docs を直接出力して NotebookLM へ取り込めます。"
        ],
        pitfalls: [
          "Tasks 環境は一時サンドボックスのため、重要な成果物は Drive へ保存し、秘密鍵を長期保管しないでください。"
        ]
      },
      {
        id: "ben-notebook",
        cat: "office",
        title: "NotebookLM 大容量リサーチスタジオ",
        sub: "300〜600 ソース · ファクト抽出で幻覚抑制 · 透かしなし音声＆スライド",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "NotebookLM を開く", url: "https://notebooklm.google.com/" },
        tips: [
          "長文執筆ループ：Web Importer で一次資料 20〜80 件を投入し、出典番号付きのデータと構成案だけを抽出した後、Gemini に戻して章ごとに執筆します。",
          "対象ソースをチェックで絞り込んでピンポイント質問ができ、透かしなしの 2 人掛け合い音声（Deep Dive / Brief / Critique）やページ編集可能な PDF スライドを書き出せます。",
          "5 時間生成上限に達しても Generate later を押せばバックグラウンドで順次処理されます。"
        ],
        pitfalls: [
          "YouTube 取り込みは字幕に依存するため、字幕なしの画面操作のみの動画は情報を取りこぼします。ソース追加後は既存の音声やスライドを手動で再生成してください。"
        ]
      },
      {
        id: "ben-chrome-autobrowse",
        cat: "agent",
        title: "Chrome Auto browse & サイドパネル連携",
        sub: "サイト横断の価格比較・入力 · @gemini アドレスバー · 10 タブ横断比較",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "Connected Apps を開く", url: "https://gemini.google.com/customize/connectors" },
        tips: [
          "右上の「Gemini に聞く」から複数サイトの比較やカート追加を依頼し、計画承認後に実行。青い制御枠が出ている間はいつでも操作を引き継げます。",
          "アドレスバーで @gemini + Tab で即座に質問でき、サイドパネルで @ を打てば最大 10 個の開いたタブを横断比較。YouTube 再生画面からタイムスタンプ付き要約を Docs/Keep へ保存できます。"
        ],
        pitfalls: [
          "シークレットモードではサイドパネル連携とアプリ接続が使えません。ログイン・権限承認・最終決済の場面では必ず人間が引き継いで操作してください。"
        ]
      },
      {
        id: "ben-workspace",
        cat: "office",
        title: "Workspace ビジネススイート + gws CLI",
        sub: "Meet 24h · Calendar 複数予約ページ · Sheets Canvas · Gems",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "gws CLI リポジトリを見る", url: "https://github.com/googleworkspace/cli" },
        tips: [
          "Meet（24 時間会議・Drive 録画・Take notes for me 議事録）と Calendar 複数予約ページで有料 SaaS を代替できます。",
          "Sheets Canvas で KPI カード、連動フィルタ、警告行を自然言語から作り「承認」で元の数式を反映。Gmail サイドパネルでの返信後に期限表を Google Docs として即作成できます。",
          "固定の執筆ルールや見本を専用 Gems に登録し、Chrome や Skills と補完して運用できます。"
        ],
        pitfalls: [
          "Sheets Build Beta などの新機能は地域別に段階展開されるため、画面上のボタン表示状況を確認してください。"
        ]
      },
      {
        id: "ben-genie-labs",
        cat: "media",
        title: "Project Genie (Genie 4) & Google Labs",
        sub: "Ultra 限定の歩ける 3D 世界 · Photos / Stitch / Pomelli",
        tiers: ["ultra5", "ultra20"],
        tips: [
          "Genie 4 は一文から環境音付きの操作可能な 3D 世界を生成し、散策途中でオブジェクトを追加できます（2〜4 秒応答）。Web 版が重い場合は Colab 内でコード実行し長尺素材を生成可能。",
          "Colab で出力した長尺素材は Gemini に秒単位で採点させて高評価カットだけ切り出してから編集します。",
          "Labs には Stitch（自然言語で UI プロトタイプ生成）、Pomelli（サイトの色とフォントを抽出しバナー作成）、Photos 動画化機能も含まれます。"
        ],
        pitfalls: [
          "Project Genie は Ultra プラン限定のため、Pro で検索に出てこないのは正常です。生成途中で追加した物体は小さく見えたり遠くに配置されたりすることがあります。"
        ]
      },
      {
        id: "ben-storage-family",
        cat: "life",
        title: "5TB〜30TB ストレージ & 1+5 ファミリーグループ",
        sub: "Colab 高速大容量マウント · メンバー間のプライバシー分離",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "ファミリー共有設定を開く", url: "https://one.google.com/settings" },
        tips: [
          "Google Drive を直接 Colab にマウントし、高画質動画素材・Blender プロジェクト・ComfyUI 出力の中継ディスクとして使えます。",
          "デスクトップ同期や gws CLI と組み合わせ、複数 AI ワークフロー共通のクラウド作業フォルダとして統一できます。"
        ],
        pitfalls: [
          "ファミリーメンバーは合計容量プールを共有しますが、写真・メール・ファイルは互いに非公開です。AI/開発者枠や Pro 版 YouTube Lite は家族共有されません。"
        ]
      },
      {
        id: "ben-life-hardware",
        cat: "life",
        title: "エンタメ特典・ハードウェア還元・開発者特典",
        sub: "YouTube Premium · Health · Home · Store 10% 還元 · Cloud バッジ",
        tiers: ["pro", "ultra5", "ultra20"],
        link: { label: "Google One 特典を開く", url: "https://one.google.com/benefits" },
        tips: [
          "地域の特典ページで YouTube、Home、Health の有効化を確認できたら、重複していた既存の個人有料プランを解約して固定費を下げられます。",
          "本契約中に対象国の公式ストアで Pixel / Watch / Buds / Nest を購入すると 10% ストアクレジット還元。Developer Program 連携で Cloud スキルバッジクレジットや NVIDIA 開発者資格も得られます。"
        ],
        pitfalls: [
          "無料トライアル中の注文は通常 Store 10% 還元の対象外です。国・地域ごとに Ultra 特典内容が大きく異なるため、確認前に YouTube 同梱を前提にしないでください。"
        ]
      }
    ]
  },
  toolkit: {
    gpuTable: {
      headers: ["GPU", "VRAM", "参考レート", "最適な用途と選び方"],
      rows: [
        {
          model: "Tesla T4",
          vram: "15–16 GB",
          rate: "~1.2 CU/hr",
          fit: "即確保の保険枠、faster-whisper 10x 字幕、軽量超解像・疎通確認向け（Blender は L4 比 5.7 倍遅く割高）"
        },
        {
          model: "NVIDIA L4",
          tag: "主力",
          vram: "22.5–24 GB",
          rate: "~1.9–2.3 CU/hr",
          fit: "コスパ最優先（Ada RT Core 搭載）：Blender 光線追跡、MiniMax H3、FlashVSR+ 2K 化、Z-Image-Turbo、MinerU、Hunyuan3D"
        },
        {
          model: "NVIDIA A100",
          vram: "40 / 80 GB",
          rate: "~8.2–11.0 CU/hr",
          fit: "RT コア非搭載のため Blender・超解像は非推奨。80GB VRAM をフルに使う複数参照 AI 動画生成専用"
        },
        {
          model: "NVIDIA G4",
          vram: "96 GB",
          rate: "~10 CU/hr",
          fit: "96GB 超大容量 VRAM で 321B 級オープン LLM API（~102 tok/s）を実行可能。品薄のためオフピーク推奨"
        },
        {
          model: "NVIDIA H100",
          tag: "Ultra",
          vram: "フラッグシップ",
          rate: "高レート",
          fit: "Pro では利用不可。Ultra 契約で全 GPU と 24 時間バックグラウンド実行を解放"
        }
      ]
    },
    prompts: [
      {
        id: "cmd-api-env",
        title: "1. AI Studio API キーの安全な保存（ローカル .env）",
        desc: "取得した API Key を本人のみ読み取り可能な .env ファイルへ保存し、ハードコードによる漏洩を防ぎます。",
        code: `mkdir -p ~/.config/video-gen
printf 'GEMINI_API_KEY=YOUR_AI_STUDIO_API_KEY\\n' > ~/.config/video-gen/.env
chmod 600 ~/.config/video-gen/.env`
      },
      {
        id: "cmd-colab-basics",
        title: "2. google-colab-cli インストール・認証・基本コマンド",
        desc: "初回認証時は必ずすべての OAuth スコープを選択してください。終了時は stop + sessions で確認します。",
        code: `# 公式 CLI の導入（Python 3.12+ 必須、uv 推奨）
uv tool install google-colab-cli
uv tool update-shell

# 初回認証と日常点検
colab version
colab usage        # 残 CU、リアルタイムレート、起動中マシンを確認
colab sessions     # 消し忘れのゾンビセッションを確認
colab stop         # 停止（セッション指定は -s <name>）

# よく使う作業コマンド
colab new -s work --gpu L4
colab upload -s work local.py /content/local.py
colab exec -s work --timeout 900 -f remote.py
colab download -s work /content/out.mp4 ./out.mp4
colab log -s work -o record.ipynb   # 実行ログを Notebook として保存
colab run --gpu T4 check_gpu.py     # 単発実行して終了後即破棄`
      },
      {
        id: "cmd-colab-grab",
        title: "3. Colab オフピーク自動 GPU 確保スクリプト（即時失敗環境変数付き）",
        desc: "503 時は既定で約 3 分待機します。COLAB_CLI_ASSIGN_RETRIES=0 で即時返し 30 秒間隔で巡回します。",
        code: `while true; do
  for gpu in L4 A100 G4; do
    if COLAB_CLI_ASSIGN_RETRIES=0 colab new -s fast --gpu "$gpu"; then
      echo "確保完了: $gpu"
      break 2
    fi
  done
  sleep 30
done
# 推奨オフピーク時間帯（日本時間）：07:00–12:00、15:00–21:00
# 応用：先に T4 を 1 台確保して初回処理を進めつつ、T4 を除いて L4 を待つと 412 回避可`
      },
      {
        id: "cmd-colab-rules",
        title: "4. Agent に渡す Colab 課金防止ルール（暴走対策）",
        desc: "プロジェクトのルールファイルや会話冒頭に貼り付け、Agent の GPU 操作を制約します。",
        code: `Google Colab（colab CLI）利用時の厳守事項：
1. 起動前にまず colab usage で残高を記録する。読めない場合は停止してユーザーに確認する。
2. T4・L4 は自律起動可。A100・G4・H100・大容量メモリ機は必ず事前に確認を取る。
3. タスクごとに独立したセッション名と --config を使い、自分が起動したマシンだけを停止し他人のセッションに触れない。
4. まず 1 フレームまたは 2 秒で試走し、問題ないことを確認してから本番を実行する。
5. 長時間タスクの colab exec には必ず --timeout 900 を付ける（30 分超は機内で start_new_session=True 背面実行 + 短時間ポーリング）。
6. 成否を問わず終了時は必ず colab stop を実行し、colab sessions で確認後、10 分後にも残高を再確認する。
7. 追加ユニットの購入操作は絶対に行わない。`
      },
      {
        id: "pmt-antigravity-api",
        title: "5. Antigravity → Gemini API 自動動画生成指示（月次クレジット利用）",
        desc: "音声除去・10 秒以下分割・360p 先行試作・元音声再合成・6 コマ比較を自動実行させます。",
        code: `Gemini API の動画モデル（利用可能モデルを一覧確認し gemini-omni-1.2-flash を優先）で動画を生成してください：
参照動画：<元動画パス>、キャラクター画像：<設定画パス群>、API キーファイル：<キーファイルパス>。
ルール：
1. 参照動画から音声を除去し、10 秒超ならカット割りに沿って 10 秒以下（かつ生成尺以上）に分割する；
2. まず 360p で生成し、構図と動きに問題ないか確認してから高画質版を出すか尋ねる；
3. プロンプトで服装特徴により置換キャラを固定し、「参照画像は容姿・服装のみ固定し、動きと背景は元動画に従う」と明記する；
4. 非同期で投入し、完了までポーリングしてからダウンロードする；
5. 生成後に元動画の音声を戻し、元動画と完成動画から各 6 フレームを抜いた比較画像を提示する；
6. 毎回投入前に概算コストを報告する。`
      },
      {
        id: "pmt-antigravity-flow",
        title: "6. Antigravity → Google Flow 深度マップ生成指示（会員ポイント利用）",
        desc: "ローカルで Depth-Anything-V2 深度グレースケール化して審査落ちを防ぎ、15 秒通しで生成します。",
        code: `Google Flow（https://flow.google.com/）で動画を 1 本生成してください：
1. まず Depth-Anything-V2 で <元動画パス> を深度グレースケール動画に変換し、終わったら私が Flow の新規プロジェクトへドラッグできるよう知らせる；
2. ブラウザで flow.google.com を開き、プロジェクト内で Nano Banana 2 を使って単体キャラクター画像を用意する（動画ポイント消費なし）；
3. 「+」からまず「動画」タブで深度動画を指定し、下部に 15 秒と表示されていることを確認してから「画像」タブで単体キャラ画像を選択する（複数人合成画像は使わない）；
4. 最初に 360p で 1 本生成し、ダウンロード後に元音声を戻して元動画とのフレーム比較を見せる；
5. 毎回実行前に消費ポイントと残りポイント数を報告する。`
      },
      {
        id: "pmt-notebook-facts",
        title: "7. NotebookLM「ファクト抽出 + 長文構成案」プロンプト",
        desc: "推測と一般論を抑え、すべてのデータにソース引用番号を必須化します。",
        code: `このノートブック内の全ソースのみを厳密な根拠とし（ソース外の推測は禁止）、長文執筆用のファクトベースを作成してください：
1. 【数値・バージョン一覧】：検証可能な具体的な数値、価格、上限枠、日付、バージョンをすべて出典番号付きで列挙する。
2. 【ソース間の矛盾と制約】：情報源どうしで食い違う記述や、各ツール・手法で明確にできない制限と落とし穴を整理する。
3. 【常識を覆す 3 つの切り口】：多くの人が誤解しやすいが、一次資料で明確に否定・逆転されている 3 点を原文根拠付きで挙げる。
4. 【実践記事アウトライン】：上記ファクトに基づき 4〜5 節の構成案を作り、各節ごとに「核となる結論 + 対応ファクト番号 + 比較表とコードブロックのどちらが適しているか」を明記する。`
      },
      {
        id: "pmt-workspace-ops",
        title: "8. Gemini Scheduled 朝刊ブリーフィング / Sheets Canvas / Gmail→Docs 連携",
        desc: "日常の Workspace 業務でよく使う 3 つの定番プロンプトセットです。",
        code: `【A. Scheduled Actions 朝刊ブリーフィング（毎日 7:30）】
「朝刊ブリーフィング」という Scheduled Action を作成してください。次の現地時間 7:30 から毎日 1 回実行し、過去 24 時間の未読 Gmail と本日の Google Calendar 予定を確認して 3 分で読める朝刊ブリーフィングを出力してください：
1. 今日中に返信・対応すべき緊急メール（最大 5 件、送信者と 1 行の要点）
2. 本日の全会議の時刻、参加者、事前準備資料
3. その他の低優先度通知メールは 1 行にまとめて要約

【B. Sheets Canvas 対話型レビューダッシュボード】
現在のシートデータを基に、Sheets Canvas で対話型の月次レビューダッシュボードを作成してください：
1. 上部に主要 KPI カード 4 枚（合計、前月比、最高項目、異常項目）
2. 中央に「カテゴリ」と「月」で連動フィルタできる推移グラフ
3. 下部に貢献度 Top 5 と平均より 20% 低い警告行を一覧表示
すべての集計は元表の数式に連動させ、今後行を追加しても自動更新されるようにしてください。

【C. Gmail サイドパネル返信 + 議事アジェンダ即作成】
このメールで相手が最も気にしている 3 点を要約し、簡潔で丁寧な返信案を下書きしてください。私が確認したら、メール内の期限・成果物・担当者を表に整理し、新しい Google Docs の会議アジェンダとして Drive に保存してください。`
      },
      {
        id: "pmt-creative-4",
        title: "9. 動画・コンテンツ制作 4 連プロンプト：MV 進行 / 編集案 / 辛口検収 / 脱 AI 文体",
        desc: "Gemini Web/アプリを総監督にして Lyria、Nano Banana、Flow を連携させる一連のプロンプトです。",
        code: `【1. MV 制作 4 ステップ進行】
テーマ：[テーマ]、伝えたい一言：[キーフレーズ]、横長 16:9 の MV を作りたいです。各ステップ完了ごとに私の確認を待ちながら 4 段階で進めてください：
1. 感情が段階的に高まる 5 パートの歌詞を書き、10〜14 カット（サイズ感・動き・感情）に分解する。
2. 私が Lyria で曲を作りサビとクライマックスの秒数を伝えたら、各カットにビートへ合わせた秒数を割り振る。
3. 各カットの Nano Banana 画像プロンプトを書く（主人公の顔立ち・服装・色調は全カット同じ記述で統一）。
4. 各キーフレームの Flow 画像→動画プロンプトを、カメラワークと被写体の動きが明確になるよう書く。

【2. 生素材からの編集プラン作成】
渡した動画素材 [ファイル名] を確認した上で、[想定視聴者] 向けにそのまま公開できる 30〜40 秒のショート動画編集案を作ってください：
1. 2 秒ごとに映像を 10 点満点で採点し、減点理由（破綻・硬直・ボケ・ノイズ）を書く。
2. 最も点数の高いパートだけを選び、「どの素材の何秒〜何秒を、完成版のどこに、なぜ使うか」を一覧化する。
3. BGM の方向性を 1 行で示し、字幕は最大 4 文（各文と表示時間付き）。
4. 見分けがつかない・不確かな箇所は推測せずそのまま列挙する。

【3. 辛口映像チェッカー】
あなたは非常に厳しい映像チェッカーです。[動画ファイル名] を最初から最後まで視聴してください。同ジャンルのヒット作基準で 10 点満点採点し、「前回より良くなった」という甘い加点はしないでください：
1. 映像：ボケ、頭切れ、文字被り、誤字、破綻、硬直。
2. テンポ：冒頭 3 秒で引き込めるか、中盤で間延びする秒数。
3. 音声：声と字幕のズレ、ノイズ、BGM による声のマスキング。
良い点は最大 3 文まで、残りはすべて問題点とし「必須修正 / 推奨修正」順に、おおよその秒数・観測内容・修正案を明記してください。

【4. 脱 AI 文体リライト】
以下は私が書いた下書きです。事実と数字は正確ですが「AI っぽい文体」になっています。書き直してください：
1. 事実・数字・順序は 1 つも変えず、書いていない体験や感想を付け足さない。
2. 本人が試したことを友人に話すような自然な口調にする（まず見たこと、次に判断。短文や 1 文だけの段落も可）。
3. 機械的な対句、「〜ではなく〜」、中身のない総括、段落末の無理な持ち上げ、「特筆すべきは」「総じて」などの接続詞を削除する。
4. 小見出しはその段落の結論がすぐわかる自然な言い回しにする。
5. 最後に 3 行で「削った表現の種類・残した核・確認が必要な曖昧箇所」を報告する。`
      }
    ]
  }
};
