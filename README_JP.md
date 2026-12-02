<p align="center">
  <img src="media/icon.png" alt="Terminal for AI CLI icon" width="128" height="128">
</p>

<h1 align="center">Terminal for AI CLI</h1>

<p align="center">
  <strong>サイドバーに本物のターミナルを。AI CLI の隣で。</strong><br>
  マルチセッション・分割ビュー・画像のドラッグ&ドロップを、エディタを離れずに。
</p>

<p align="center">
  <a href="https://github.com/den0206/terminal-for-ai-cli/releases/latest"><img alt="Download VSIX" src="https://img.shields.io/badge/Download-.vsix-2f7bff?style=for-the-badge&labelColor=111111"></a>
</p>

<p align="center">
  <img alt="VS Code 1.125+" src="https://img.shields.io/badge/VS%20Code%20%2F%20Cursor-1.125%2B-2f7bff?style=flat-square&labelColor=111111">
  <img alt="Cross platform" src="https://img.shields.io/badge/Platform-macOS%20%2F%20Linux%20%2F%20Windows-2f7bff?style=flat-square&labelColor=111111">
  <a href="https://opensource.org/licenses/MIT"><img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-2f7bff?style=flat-square&labelColor=111111"></a>
</p>

<p align="center">
  <a href="README.md">English</a> · 日本語
</p>

<p align="center">
  <!-- BEGIN:release -->
  最新リリース: <a href="https://github.com/den0206/terminal-for-ai-cli/releases/tag/Ver_0.7.2"><strong>Ver_0.7.2</strong></a>（2026-11-14）
  <!-- END:release -->
</p>

---

**Terminal for AI CLI** は、VS Code / Cursor のサイドバーに `xterm.js` のフルターミナルを常駐させる拡張機能です。
バックエンドは実 PTY プロセス（`node-pty`）。AI CLI を片側で走らせながら、もう片側で作業を続けるワークフローのために作られています。

> 「AI エージェントはサイドバーで走り続け、エディタは自分のもののまま。」

エディタ下部のターミナルパネルはコードの縦幅を奪います。このビューは代わりに Activity Bar に置かれます。
最大 2 つのシェルを、上下分割で、常に見える位置に、独立した高さとテーマで。

<p align="center">
  <img src="media/demo.gif" width="1172" alt="サイドバーで 2 つのシェルを並べて動かしている様子">
</p>

> **インストール後の最初の一手**: ビューをセカンダリサイドバーへ移動します。ファイルツリーを覆わず、コードの横にターミナルを置けます。
> **Activity Bar の Terminal For AI アイコンを右クリック → Move To → Secondary Side Bar。**
> アイコンをウィンドウ右端へドラッグしても同じことができます。

<p align="center">
  <img src="media/walkthrough/move.png" width="560" alt="Activity Bar の Terminal For AI アイコンを右クリックし、Move To → Secondary Side Bar を選ぶ操作">
</p>

## 目次

- [できること](#できること)
- [クイックスタート](#クイックスタート)
- [使い方](#使い方)
- [機能一覧](#機能一覧)
- [設定項目](#設定項目)
- [コマンド](#コマンド)
- [ストレージとメモリ](#ストレージとメモリ)
- [セキュリティ](#セキュリティ)
- [制限事項](#制限事項)
- [トラブルシューティング](#トラブルシューティング)
- [開発](#開発) / [リリース手順](#リリース手順)
- [リンク](#リンク)

## できること

- **サイドバーに 2 つのシェル** — ツールバーのドロップダウンから追加・切り替え・終了。
- **分割ビュー** — 2 セッションを同時表示。間の仕切りはドラッグでリサイズ可能。
- **リロードしてもスクロールバックが残る** — セッションごとに出力をバッファし、Webview 再読み込み時に再生。
- **安定した名前** — `Terminal 1`, `Terminal 2`, … 空いた番号は再利用。
- **画像・動画を選択** — 各ペインの `📎` から選択したファイルの実パスを、そのターミナルへ入力。
- **画像をドラッグで投入** — `Shift` を押しながらドロップすると、保存された画像のエスケープ済みパスがシェルに入力されます。
- **使用状況表示** — 保存画像のサイズと拡張ホストのメモリをツールバーに常時表示。
- **テーマプリセット** — 9 種類の配色（Modern, Basic, Homebrew, …）を即時適用。
- **高さの調整** — 下端のハンドルをドラッグ。値は保存されます。
- **Clear all sessions** — インラインの確認を挟んで全シェルを終了。

テレメトリなし、ネットワークアクセスなし、アカウント不要。すべて拡張ホスト内でローカルに動作します。

## クイックスタート

### 動作要件

| 項目 | 内容 |
|------|------|
| エディタ | **VS Code / Cursor 1.125 以降** |
| プラットフォーム | macOS / Linux / Windows（Apple Silicon, x64, arm64） |
| Node.js | 20 以降（ソースからビルドする場合のみ） |
| 依存 | `node-pty`（ネイティブ。VSIX にはビルド済みバイナリを同梱） |

### インストール

Marketplace 未公開です。[**Releases**](https://github.com/den0206/terminal-for-ai-cli/releases/latest) から
`terminal-for-ai-cli-X.Y.Z.vsix` をダウンロードしてインストールしてください：

```bash
code --install-extension terminal-for-ai-cli-X.Y.Z.vsix
```

エディタからでも可能です：拡張機能ビュー → `…` メニュー →「VSIX からのインストール…」。

リリース版の VSIX には **全プラットフォーム** の `node-pty` prebuild が同梱されています。
ローカルビルド（`npm install && npm run package`）も可能ですが、その VSIX はビルドしたマシンでしか動きません。
詳細は [node-pty と全プラットフォーム対応パッケージ](#node-pty-と全プラットフォーム対応パッケージ) を参照。

### 初回起動

Activity Bar から **Terminal For AI** を開きます。ログインシェル（または `aiTerminal.defaultShell`）で
最初のセッションがワークスペースルート（フォルダ未オープン時はホームディレクトリ）に自動生成されます。

## 使い方

### ツールバー

```
[ Terminal 1 ▾ ]  💾 0.0MB · 🧠 312MB  [ + ]  [ ▢ ]  [ 🗑 ]
```

| コントロール | 動作 |
|--------------|------|
| ドロップダウン | アクティブセッションの切り替え |
| 使用状況表示 | 保存画像 / 拡張ホストの RSS → [ストレージとメモリ](#ストレージとメモリ) |
| `+` | 新規セッション（上限 2 セッションで無効化） |
| `▢` / `▦` | 分割ビューの切り替え（2 セッション必要） |
| `🗑` | アクティブセッションを終了 |

ヘッダー右側にはステータス（「Registered sessions: 2」やエラーなど）が表示されます。

### 分割ビュー

2 つ目のセッションを作成してから `▢` を押します。両ペインが同時に描画され、間の仕切りはドラッグでリサイズできます
（比率は 20〜80% に制限され、保存されます）。フォーカス中のペインは枠線で示され、クリックでアクティブになります。

### 画像・動画を選択する

各ターミナルペインのタイトルバーにある `📎` を押すと、OS 標準のファイル選択画面から画像・動画を複数選択できます。
ファイル自体はコピーせず、ボタンを押したターミナルへ、選択順にシェルエスケープ済みの実パスを空白区切りで入力します。
対応形式は PNG、JPEG、GIF、WebP、BMP、TIFF、HEIC、SVG、MP4、MOV、M4V、WebM、AVI、MKV です。

パスだけを入力するため、ファイルサイズと選択件数には上限がありません。安全策として、エスケープ後の入力全体が
64 KiB を超える選択は一件も入力せず拒否します。Remote ワークスペースを含め、ターミナルと同じファイルシステムを
選択対象とし、選択完了またはキャンセル後は元のターミナルへフォーカスを戻します。

### ファイルと画像のドロップ

ドラッグする際は **`Shift` を押したまま** ドロップします。押さない場合はエディタ側のドロップ処理が
優先されるため、これは意図的な仕様です。シェルに入力される内容はドラッグ元によって変わります。

| ドラッグ元 | 入力されるもの | 理由 |
|------------|----------------|------|
| エディタの**エクスプローラ**（任意のファイル） | そのファイル自身のエスケープ済みパス | ドロップに `text/uri-list` が付き、実パスが分かるため |
| **OS**（Finder / エクスプローラ）、画像のみ | このウィンドウのストレージに保存したコピーのパス | Webview は OS からドロップされたファイルの実パスを読めないため、バイト列をコピーする |

コピーはスクリーンショットには妥当ですが、ソースファイルには不適切です（エージェントがコピーを
編集しても元のファイルは変わりません）。そのため OS からのドロップは従来どおり `image/*` の 10MB 以下だけを
受け付けます。ソースファイルは実パスの分かるエクスプローラからドラッグしてください。

1 回のドロップで入力されるのは最大 50 パスまでで、空白区切りです。使われるのは `file:` の URI だけで、
そのプラットフォームのシェルで安全に引用できないパスは、中途半端にエスケープせずスキップします。

### リンクを開く

出力中の `http(s)` URL を `Cmd`（macOS）/ `Ctrl`（Windows, Linux）+ クリックすると、既定のブラウザで開きます。
VS Code のターミナルと同じ操作です。認証 URL を表示する AI CLI のサインインで便利です。

**プレーンクリック**では、リンクの近くに小さなポップオーバーが出て「**ブラウザで開く**」と
「**URL をコピー**」を選べます。コピーはサインインで効きます。表示された URL を、目的のアカウントで
既にサインイン済みのブラウザに貼りたいことが多いためです。ポップオーバーが出るのは、選択範囲が無い状態で
リンク上を動かさずにクリックしたときだけなので、リンクをまたぐ範囲選択はこれまでどおりです。
`Esc` か別の場所のクリックで閉じ、その `Esc` は CLI には送られません。

ブラウザを起動する前に、URL 全体を出した確認ダイアログが表示されます。拡張機能から開くリンクに VS Code 側の
確認は出ない仕様のため、この拡張が独自に挟んでいるものです。煩わしい場合は `aiTerminal.confirmOpenLink` で
オフにできます。

### 文字列を探す

`Cmd` / `Ctrl` + `F` でターミナルの上に検索バーが開きます。対象は**フォーカス中のターミナルだけ**で、
テーマのドロップダウンと同じ考え方です。左のバッジがどちらを検索しているかを示します。

| キー | 動作 |
|------|------|
| `Cmd` / `Ctrl` + `F` | 検索バーを開く（既に入力があれば選択状態にする） |
| `Enter` | 次の一致へ |
| `Shift` + `Enter` | 前の一致へ |
| `Esc` | 閉じてターミナルにフォーカスを戻す |

`Aa` で大文字小文字を区別し、`.*` で正規表現として扱います。一致箇所はすべてハイライトされ、
件数が入力欄の隣に出ます。バーを閉じるとハイライトも消えます。`Ctrl` + `F` はシェルより先に
検索バーが受け取るため、CLI に前方移動キーとして流れることはありません。

### 高さとテーマ

ターミナル下のハンドルをドラッグしてリサイズ（220〜1000px、保存されます）。

**テーマはターミナルごとに設定できます。** ドロップダウンはフォーカス中のターミナルに適用され、
対象は「Theme」ラベル横のバッジ（`Terminal 1` / `Terminal 2`）に表示されます。
ペインをクリックする（またはセッションのドロップダウンで切り替える）と対象が変わります。
選択は即時適用され、`aiTerminal.themePreset`（Terminal 1）または
`aiTerminal.themePresetSecondary`（Terminal 2）に書き戻されるため再起動後も維持されます。
Terminal 2 は個別に設定するまで Terminal 1 のテーマを引き継ぎます。
分割ビューでは各ペインが枠線も含めてそれぞれの配色で描画されます。

### 再起動後に開き直す

各ターミナルのスクロールバックは、出力が落ち着いたタイミングでこのウィンドウのストレージに書き出され、
エディタを起動し直したときに読み戻されます。戻ってくるのは**履歴だけ**です。そこに写っているシェルは
前のプロセスと一緒に終了しているため、復元されたテキストは前後を薄い区切り線で囲んで示されます。
その下では新しいシェルが通常どおり起動します。

保存単位はテーマと同じくターミナル番号（`Terminal 1` / `Terminal 2`）です。セッション ID は起動ごとに
変わるためです。「Clear all sessions」、設定をオフにしたとき、そして起動時に 24 時間（保存画像と同じ TTL）を過ぎたものが削除されます。
ディスクに何も残したくない場合は `aiTerminal.restoreScrollback` を `false` にしてください。

### 描画

ターミナルは既定で xterm.js の **DOM レンダラ**で描画します。`aiTerminal.rendererType` を `webgl` に
すると **WebGL レンダラ**を使います。DOM レンダラと比べて変わるのは次の 2 点です。

- **罫線・ブロック文字をフォントではなくターミナル自身が描く**ため、AI CLI の TUI が引く枠線が
  この行間でも途切れずに繋がります。
- **大量出力時の CPU 負荷が下がります**。行ごとに DOM ノードを作らず、GPU のテクスチャアトラスから
  グリフを描くためです。

`aiTerminal.rendererType` で何を試すかを決めます。

| 値 | 動作 |
|----|------|
| `auto`（既定） | DOM レンダラを使う |
| `webgl` | WebGL を試し、初期化できなければ DOM レンダラに切り替える |
| `dom` | WebGL を使わない |

このフォールバックは GPU が無い環境のためだけのものではありません。WebGL のコンテキストは実行中にも
失われることがあり（ドライバのリセット、1 ウィンドウ内のコンテキスト数の上限など）、このビューは
非表示の間もコンテキストを保持し続けます。失われた場合はアドオンを外し、そのセッションの間は両ペインとも
DOM レンダラで描画を続けます。再取得を試みて画面が点滅するより確実だからです。

`auto` で WebGL を選ばないのは、Cursor 3.30（Electron 43）の Webview では WebGL のグリフが
1/devicePixelRatio の大きさで描かれ、字間が開いてしまうためです。

### すべて閉じる

一番下の「Clear all sessions」は確認を挟んだ後、全シェル（`SIGHUP`）とその子孫プロセス（`SIGTERM`）を終了し、2 秒後も残れば `SIGKILL` します。
保存済み画像もすべて削除します。

## 機能一覧

| 機能 | 説明 |
|------|------|
| マルチセッション | 最大 2 つの PTY セッション。ドロップダウンで切り替え |
| 分割ビュー | 2 セッション同時表示。分割比はドラッグ可能で永続化 |
| セッション名 | `Terminal N` 形式。空き番号を再利用 |
| スクロールバック | xterm 側 3000 行 + セッションごと 2MB のバッファ。Webview の再作成中に出た出力は残るが、それ以前の出力は再生されない |
| 画像・動画の選択 | 各ペインの `📎` からメディアを選び、シェルエスケープ済みの実パスをそのターミナルへ入力 |
| ファイルのドラッグ&ドロップ | `Shift` + ドロップ → エクスプローラからはファイル自身のパス、OS からの画像は保存したコピーのパスを入力 |
| リンクのクリック | `Cmd` / `Ctrl` + クリックで `http(s)` URL を既定のブラウザで開く。プレーンクリックでは「開く / コピー」を選べる |
| 画像クリーンアップ | セッション終了時・拡張の deactivate 時・起動時（孤児と 24 時間 TTL）に削除 |
| 使用状況表示 | ディスク上の合計（保存画像 + 保存スクロールバック）と拡張ホストの RSS。可視時に 30 秒ごと更新 |
| スクロールバックの復元 | 各ターミナルのスクロールバックがエディタ再起動をまたいで残る（読み取り専用の履歴として） |
| スクロールバック内検索 | `Cmd` / `Ctrl` + `F` でフォーカス中のターミナルを検索。件数表示・大文字小文字・正規表現トグル付き |
| テーマプリセット | `modern`, `basic`, `clearDark`, `clearLight`, `grass`, `homebrew`, `manPage`, `ocean`, `pro` |
| ターミナル別テーマ | `Terminal 1` / `Terminal 2` がそれぞれのプリセットを保持。ドロップダウンはフォーカス中のターミナルに適用 |
| 高さ調整 | ドラッグハンドル、220〜1000px、Webview state に永続化 |
| 起動コマンド | セッション作成直後に順番送信 |
| 作業ディレクトリ | ワークスペースルート（無ければホーム）。使用前に検証 |
| プロセス後始末 | シェルに `SIGHUP`、子孫（`nohup` を含む）に `SIGTERM`、2 秒後に `SIGKILL`。切り離されたデーモンは対象外。Windows は `taskkill /T` |
| ロギング | VS Code の `LogOutputChannel`（Output パネルの "Terminal For AI CLI"） |
| GPU 描画 | `rendererType: webgl` で WebGL レンダラを使用。使えなければ自動的に DOM レンダラへ切り替え |

## 設定項目

| 項目 | キー | 説明 |
|------|------|------|
| 既定シェル | `aiTerminal.defaultShell` | シェルの絶対パス。空ならログインシェル。不正なパスは警告のうえ既定にフォールバック。**machine スコープ**のため、ワークスペース設定からは上書きできません。 |
| 起動コマンド | `aiTerminal.startupCommands` | セッション作成直後に順に送信するコマンド配列。空文字は除外されます。**machine スコープ**のため、ワークスペース設定からは上書きできません。 |
| リンクを開く前の確認 | `aiTerminal.confirmOpenLink` | クリックしたリンクをブラウザで開く前に、URL 全体を出した確認ダイアログを表示します。既定は `true`。 |
| リソース表示 | `aiTerminal.showResourceStats` | この拡張がディスクに置いているサイズ（保存画像 + 保存スクロールバック）と拡張ホストのメモリをツールバーに表示します。既定は `true`。`false` にすると表示だけでなく背後のポーリングも止まります。 |
| スクロールバックの復元 | `aiTerminal.restoreScrollback` | 各ターミナルのスクロールバックをディスクに保存し、再起動後に読み戻します。既定は `true`。**machine スコープ**。 |
| 描画方式 | `aiTerminal.rendererType` | ターミナルの描画方式。`auto`（既定）/ `webgl` / `dom`。[描画](#描画) を参照。 |
| テーマプリセット（Terminal 1） | `aiTerminal.themePreset` | 9 プリセットのいずれか。Terminal 1 にフォーカスがある間、Webview のドロップダウンも同じ設定を書き換えます。 |
| テーマプリセット（Terminal 2） | `aiTerminal.themePresetSecondary` | 9 プリセットのいずれか。空なら Terminal 1 のテーマを引き継ぎます。Terminal 2 にフォーカスがある間、Webview のドロップダウンが書き換えます。 |

## コマンド

| コマンド | 説明 |
|----------|------|
| `Terminal For AI CLI: フォーカス` | ターミナルビューにフォーカスして表示します。 |
| `Terminal For AI CLI: 新しいセッション` | 新しいターミナルセッションを作成します。 |
| `Terminal For AI CLI: 画像をクリーンアップ` | このウィンドウのストレージにある保存画像を、稼働中のターミナルが使用中のものも含めてすべて削除します（確認あり）。 |

## ストレージとメモリ

ツールバーの表示は `💾 <保存画像> · 🧠 <RSS>` で、ビューが可視の間 30 秒ごとに更新されます。
`aiTerminal.showResourceStats` を `false` にすると、表示だけでなく背後のポーリングも止まります。
ディレクトリの走査結果はキャッシュされ、画像の保存・削除が起きたときにだけ再計測するため、
定常状態では I/O が発生しません。

**💾 保存画像** — `<workspaceStorage>/terminal-for-ai-cli/images/` 以下のファイルの合計サイズ。
ドロップした画像の実体です。保存先は**ウィンドウ（ワークスペース）単位**で、フォルダを開いて
いない場合のみグローバルストレージにフォールバックします。ウィンドウごとに拡張ホストが
分かれているため、共有すると片方の起動時クリーンアップがもう片方の使用中ファイルを消して
しまうためです。削除タイミングは次のとおり：

| タイミング | 削除対象 |
|------------|----------|
| セッションを閉じた / シェルが終了した | そのセッションにドロップされた画像 |
| 「Clear all sessions」 | すべての画像 |
| 拡張の deactivate（ウィンドウを閉じた） | そのウィンドウのすべての画像 |
| 拡張の起動時 | クラッシュで残った孤児ファイルと、24 時間より古いファイル |

通常利用ではほぼ 0 のままです。増え続ける場合はクリーンアップが効いていないサインで、
追跡はメモリ上のため、エディタを強制終了すると次回起動時の掃除までファイルが残ります。

**🧠 RSS** — **拡張ホストプロセス** の `process.memoryUsage().rss`。このプロセスは共有で、
Node ランタイム・インストール済みの他の全拡張機能・`node-pty` などのネイティブモジュールを含みます。
この拡張単体の値ではありません。

含まれないもの：Webview（別のレンダラープロセス。xterm のスクロールバックはこちら）と、
起動したシェル本体（拡張ホストの子プロセス）。リークを察知するための傾向値として使ってください。

**Webview 側のメモリ** — ビューは `retainContextWhenHidden: true` で表示されます。非表示にしても
Webview が破棄されないぶん常時メモリを使いますが、その代わりサイドバーを切り替えても
ターミナルの状態がそのまま残ります。内訳はセッションごとに xterm のスクロールバック 3000 行と、
ペイン切り替え時の復元用バッファ（1 セッションあたり最大 200 万文字）です。復元用バッファは
受信チャンクをそのまま保持するリング構造で、上限を超えた分だけを先頭から捨てます。

## セキュリティ

- **Workspace Trust 対応** — `aiTerminal.defaultShell` と `aiTerminal.startupCommands` は
  **machine スコープ**で、かつ `capabilities.untrustedWorkspaces.restrictedConfigurations` に
  登録しています。リポジトリ側の `.vscode/settings.json` からシェルや起動コマンドを差し替えて
  任意コマンドを実行させることはできません。
- **シェルパス検証** — プロセス起動前に、絶対パス・存在・実行可能を確認。
- **起動コマンド** — 空文字を除いた文字列のみを送信します。設定はユーザーのマシン設定に
  限定されているため、内容の検閲は行いません（`terminal.integrated.profiles` と同じ信頼水準）。
- **作業ディレクトリ検証** — 使用前に存在を確認。
- **画像の検証** — MIME タイプ、10MB のサイズ上限、Base64 の整合性、パストラバーサル対策のファイル名サニタイズ。
- **保存されるスクロールバック** — `aiTerminal.restoreScrollback` が有効なとき、ターミナルの出力は
  このウィンドウのストレージに書き出されます。CLI が表示したもの（トークンを含む）が削除されるまで
  ディスク上に残るということです。ワークスペースストレージ内に留まり、マシンの外には出ません。
  「Clear all sessions」、設定のオフ、24 時間経過のいずれかで削除されます。読み戻したスナップショットは
  検証とサイズ上限のチェックを通してからターミナルに書き込まれます。
- **外部リンク** — OS に渡すのは `http` / `https` のみ。それ以外のスキームは警告を出して破棄します。
- **シェルエスケープ** — ドロップ画像のパスはプラットフォーム別にクォートしてからシェルに書き込み。
  POSIX はシングルクォート、Windows はダブルクォートで、`cmd.exe` が展開する `%` `!` や `"` を
  含むパスは誤ったエスケープをせずエラーにします。
- **厳格な CSP** — nonce ベースのスクリプト実行。nonce とセッション ID は `Math.random()` ではなく Node の `crypto` で生成。
- **`any` 型ゼロ** — Webview 境界をまたぐメッセージはすべて Discriminated Union + exhaustive check。
- **ネットワークアクセスなし** — 拡張機能は一切通信しません。

## 制限事項

| 項目 | 説明 |
|------|------|
| セッション上限 2 | サイドバーの実用性を保つための設計判断（`MAX_SESSIONS`）。 |
| シェル自体は再起動をまたげない | スクロールバックは読み取り専用の履歴として戻りますが、OS プロセスは終了しています。再起動後は必ず新しいシェルになります。 |
| Windows の PTY 挙動 | ConPTY / winpty は概ね安定していますが、全画面 TUI やカーソル制御が重いアプリでは OS のターミナルと差が出ます。 |
| リサイズの遅延 | リサイズは即時通知されますが、Webview のレイアウト再計算でわずかに遅れることがあります。 |
| プリセットのみ | ユーザー定義の配色は未対応。 |
| Alpine / musl 非対応 | `linux-x64-musl` はパッケージングのマトリクスに含まれていません。 |

## トラブルシューティング

### 「Failed to create session」/ シェルが起動しない

`aiTerminal.defaultShell` を確認してください。**実行可能ファイルの絶対パス** である必要があり、
`zsh` のような名前だけの指定は拒否され、警告のうえログインシェルにフォールバックします。
詳細は Output パネルの「Terminal For AI CLI」に出ます。

### ファイルをドロップしても何も起きない

**`Shift`** を押しながらドラッグし、アクティブなセッションがあることを確認してください
（ドロップはアクティブセッションに送られます）。OS から直接のドロップは `image/*` かつ 10MB 以下だけを
受け付けます。それ以外は、実パスを運べるエディタのエクスプローラからドラッグしてください。

### 分割ビューのボタンが効かない

分割ビューには **2 つ** のセッションが必要です。ステータスに
「Add a second session to enable split view.」と表示されます。

### 保存画像のサイズが増え続ける

エディタの強制終了などで、メモリ上の追跡から外れた孤児ファイルが残っている可能性が高いです。
`Terminal For AI CLI: 画像をクリーンアップ` を実行するか、再起動してください（起動時に孤児と 24 時間超のファイルを削除します）。

### RSS が大きく見える

拡張ホスト全体の値で、他の全拡張機能と共有です。[ストレージとメモリ](#ストレージとメモリ) を参照。
絶対値ではなく傾向を見てください。

### 他のマシンで VSIX が読み込めない

ローカルビルドの VSIX にはビルドしたプラットフォーム用の `node-pty` しか含まれません。
全プラットフォーム対応が必要な場合は `Export VSIX` ワークフローの artifact を使ってください。

## 開発

```bash
npm install
npm run compile        # bundle:webview + tsc -> dist/ と media/
npm run watch          # TypeScript ウォッチモード
npm run typecheck      # tsc --noEmit（以前の ESLint 工程の代替）
npm test               # Vitest
npm run test:coverage  # カバレッジレポート
npm run package        # vsix/ に VSIX を出力
```

VS Code / Cursor で `F5` を押すと Extension Development Host が起動します。

生成物: `dist/extension.js`（拡張ホスト）、`media/webview.js` + `media/webview.js.map` +
`media/xterm.css`（Webview）。
主要依存: `node-pty`, `@xterm/xterm`, `@xterm/addon-fit`, `esbuild`, `typescript`, `vitest`。

### アーキテクチャ

| 領域 | ファイル | 役割 |
|------|----------|------|
| エントリーポイント | `src/extension.ts` | コマンドと Webview プロバイダーの登録。 |
| ビュープロバイダー | `src/view/aiTerminalViewProvider.ts` | メッセージ処理、セッション管理、テーマ・使用状況の送信。 |
| Webview テンプレート | `src/view/htmlTemplate.ts` | Webview の HTML / CSS 骨格を生成。 |
| 画像ストレージ | `src/view/imageManager.ts` | ドロップ画像の保存、セッション単位の追跡、孤児の削除。 |
| テーマ定義 | `src/theming/themePresets.ts` | プリセット配色・プレビュー・検証。 |
| セッション管理 | `src/terminal/sessionManager.ts` | `node-pty` でシェルを起動し、入出力を中継、プロセスツリーを終了。 |
| 検証 | `src/utils/validation.ts` | シェルパス、起動コマンド、作業ディレクトリの検証。 |
| ロギング | `src/utils/logger.ts` | VS Code の `LogOutputChannel`。 |
| nonce | `src/utils/nonce.ts` | CSP 用の暗号学的に安全な nonce。 |

Webview（`src/webview/main.ts`）はクラスベース構成です。`DOMElements`（要素参照）、
`SessionStateManager` / `UIStateManager` / `ThemeStateManager`（状態）、`TerminalManager`（xterm インスタンス）、
`AppController`（イベント統括）。双方向のメッセージ型は `src/shared/types.ts` に定義されています。

### node-pty と全プラットフォーム対応パッケージ

`node-pty` はネイティブモジュールですが、1.1.0 は Node-API（`node-addon-api` 7）ビルドで ABI が安定しています。
そのため **エディタの Electron バージョンに合わせた再ビルドは不要** で、`npm install` で作ったバイナリが
VS Code / Cursor のどのバージョンでも動きます。差異は OS と CPU アーキテクチャだけです。

`Export VSIX` ワークフロー（`.github/workflows/export-vsix.yml`）はランナーマトリクスでビルドし、
**全プラットフォームで動く単一の VSIX** を組み立てます：

| ターゲット | `node_modules/node-pty/prebuilds/<target>/` に配置するファイル |
|------------|----------------------------------------------------------------|
| `darwin-arm64`, `darwin-x64` | `pty.node`, `spawn-helper` |
| `linux-x64`, `linux-arm64` | `pty.node` |
| `win32-x64`, `win32-arm64` | `pty.node`, `conpty.node`, `conpty_console_list.node`, `winpty.dll`, `winpty-agent.exe` |

ローダー（`lib/utils.js`）が実行時に `prebuilds/${process.platform}-${process.arch}/` を解決するため、
拡張側のコード変更は不要です。ローダーは `prebuilds/` より先に `build/Release` を探すため、
`node_modules/node-pty/build/**` は `.vscodeignore` で除外しています（同梱するとビルドしたマシンでしか動かない VSIX になります）。

パッケージ前に `node scripts/verify-prebuilds.mjs` を実行すると、全ターゲットが揃っているか、
`spawn-helper` の実行ビットが残っているかを確認できます。`npm run package` は、そのスロットが空のときだけ
現在の OS の `build/Release` を `prebuilds/` にコピーします。

### リリース手順

#### 初回セットアップ（Open VSX、1 回だけ）

配布先は [Open VSX](https://open-vsx.org/) のみです。VS Code Marketplace には公開していません
（Cursor は MS Marketplace を参照できず、publish に必要な PAT の発行元である Azure DevOps 組織が
有料の Azure サブスクリプション必須になったため）。

| # | 作業 | 場所 |
|---|------|------|
| 1 | リポジトリを Public にする | GitHub → Settings → Danger Zone |
| 2 | Eclipse アカウントを作成し、**GitHub Username** 欄を埋める | [accounts.eclipse.org](https://accounts.eclipse.org/user/edit) |
| 3 | GitHub でログインし **Publisher Agreement** に署名 | [open-vsx.org](https://open-vsx.org/) |
| 4 | アクセストークンを発行（再表示されないので控える） | [open-vsx.org/user-settings/tokens](https://open-vsx.org/user-settings/tokens) |
| 5 | トークンを Secret `OVSX_TOKEN` として登録 | GitHub → Settings → Secrets and variables → Actions |
| 6 | `npx --yes ovsx create-namespace <publisher> -p <token>` | ローカル |

手順 2 の **GitHub Username 欄**は、open-vsx.org にログインする GitHub アカウントと完全に一致させます。
ここが空または不一致だと publish が 401 で落ちます。Eclipse 側のユーザー名自体は照合に使われません。
また ECA（Eclipse Contributor Agreement）は Eclipse プロジェクトにコードを提供するための別の同意書で、
拡張機能の公開には不要です。

手順 6 の `<publisher>` は `package.json` の `publisher` フィールドです。名前空間はこれと一致させます。

`OVSX_TOKEN` が未設定の場合、リリース自体は成功し公開ステップだけが警告付きでスキップされます。

#### 通常のリリース

`release/Ver_X.Y.Z` ブランチを push します。`Export VSIX` ワークフローが以下を行います：

1. 各 OS/arch で `node-pty` をビルドし、全プラットフォーム対応の VSIX を 1 つ作成
2. `package.json` の version を `X.Y.Z` に設定（バージョンの正はブランチ名）
3. `Ver_X.Y.Z` タグで GitHub Release を公開し、`terminal-for-ai-cli-X.Y.Z.vsix` を添付
4. [Open VSX](https://open-vsx.org/?search=terminal-for-ai-cli) に公開（`OVSX_TOKEN` 設定時。`+N` 再ビルドは対象外）
5. version の変更と更新後の `<!-- BEGIN:release -->` ブロックを **main に直接コミット**（release ブランチを手で main へマージする必要はありません）

```bash
git switch main && git pull
git switch -c release/Ver_0.1.0
git push -u origin release/Ver_0.1.0
```

**バージョンの正はブランチ名だけです。** `package.json` を手で編集する必要はありません
（ワークフローがビルド前に書き込み、リリース後に main へコミットします）。

| ブランチ名が指す版 | 挙動 |
|--------------------|------|
| 既存の最新より新しい | そのまま公開。番号を飛ばしても構いません（`Ver_0.0.5` → `Ver_0.0.9` など） |
| 既存と同じ | `X.Y.Z` を保ったまま再ビルド番号を付与（`Ver_X.Y.Z+1`、次は `+2`）。**公開済みリリースは不変**なので Open VSX への公開はスキップされます |
| 既存の最新より古い | **ワークフローが失敗**。ブランチ名のタイプミスによる誤公開を防ぎます |
| `release/Ver_X.Y.Z` 形式でない | **ワークフローが失敗** |

`+N` はタグと資産名にだけ現れ、`package.json` には VS Code が要求する数値3成分の `X.Y.Z` が入ります。

リリースノートの元は `CHANGELOG.md` です。VSIX をビルドする前に
`scripts/release-changelog.mjs` が走り、`[Unreleased]` を `## [X.Y.Z] - YYYY-MM-DD` の見出しへ
切り出して末尾の比較リンクを書き換えます。この順序が重要で、拡張機能ページの Changelog タブが
表示するのは **VSIX に同梱された** `CHANGELOG.md` です。後から `main` を直しても公開ページは
`Unreleased` のまま残ります。スクリプトは冪等なので `+N` 再ビルドでは何もしません。

本文は次の優先順で決まります：

| 優先 | 参照元 |
|------|--------|
| 1 | 手書きの `docs/release-notes/X.Y.Z.md`（同じ版の `+N` 再ビルドで共有） |
| 2 | `CHANGELOG.md` の `[X.Y.Z]` 節（未切り出しなら `[Unreleased]`） |
| 3 | 前版の `Ver_*` タグ以降のコミット（`feat:` と `fix:` のみ） |
| 4 | `gh release create --generate-notes` へフォールバック |

公開される内容の事前確認や、手書きノートの下書きは次のとおり：

```bash
scripts/gen-release-notes.sh 0.0.3 --stdout          # 表示のみ
scripts/gen-release-notes.sh 0.0.3                   # -> docs/release-notes/0.0.3.md
scripts/gen-release-notes.sh 0.0.3 --from-commits    # CHANGELOG を無視しコミットから生成
node scripts/release-changelog.mjs 0.0.3             # [Unreleased] を手動で切り出す
```

`release/**` の他のブランチへの push や手動実行では、Release は作らず VSIX を artifact として出力するだけです。

### アイコン

- **拡張機能アイコン**（`package.json` → `icon`）: `media/icon.png`、128×128 の透過 PNG。
- **アクティビティバーアイコン**（`contributes.viewsContainers.activitybar[].icon`）: `media/icon-bit.png`。Webview ヘッダーでも使用。

### CI/CD

| ワークフロー | トリガー | 内容 |
|--------------|----------|------|
| `ci.yml` | `feature/**`, `fix/**`, `main`, `develop` への push | 型チェック、コンパイル、Vitest、カバレッジ（Node 24.x）。`package.json` が最新の `Ver_*` タグより古い場合も失敗し、main への同期漏れを検知します |
| `pr-check.yml` | すべての PR | フル検証、カバレッジコメント、バンドルサイズ、`npm audit`、TruffleHog |
| `export-vsix.yml` | `release/**` への push、手動実行 | 全プラットフォームの `node-pty` ビルド + VSIX artifact。`release/Ver_X.Y.Z` なら GitHub Release も公開 → [リリース手順](#リリース手順) |

マージ前にすべてのチェックに合格する必要があります。

## リンク

| | |
|---|---|
| ダウンロード | [Releases](https://github.com/den0206/terminal-for-ai-cli/releases/latest) |
| English README | [README.md](README.md) |
| 変更履歴 | [CHANGELOG.md](CHANGELOG.md) |
| バグ報告・要望 | [Issues](https://github.com/den0206/terminal-for-ai-cli/issues) |
| ライセンス | [MIT](LICENSE.md) |
