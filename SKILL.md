---
name: ai-video-studio
version: 1.0.0
description: >-
  AI 影片動畫全能生成工作坊（Unified Programmatic & Motion Video Studio）。融合 Remotion 電影級動態設計（12 項動畫原則、Spring 物理、五層視覺堆疊、節拍同步、SFX 合成與逐幀視覺驗證）、Manim 數理原理動畫（Scene Graph 多幕架構、攝影機運鏡與自動偵錯修復迴圈），以及 Manim+Remotion 雙引擎爆款短影音管線。當使用者要求「做影片」、「影片生成」、「做動畫」、「產品宣傳片」、「教學解說動畫」、「Reels/Shorts 短片」時觸發；觸發時優先詢問並確認影片形式與規格，再啟動對應引擎。
---

# 🎬 AI Video Studio：全能程式化影片與動畫生成工作坊

本技能融合六大開源專案之頂尖工程實踐（`remotion-claude-skill`、`claude-remotion-skill`、`video-shotcraft`、`manim-ai-video-gen`、`manim-video-generator`、`shorts-project`），提供零亂碼、4K 向量級、幀級精準控制的自動化影片製作引擎。

---

## 0. 強制前置閘門：先問形式，再決定引擎 (Interactive Format Gate)

**當使用者要求「做影片」、「影片生成」或「做動畫」，且尚未明確指定製作形式時，嚴禁直接寫程式碼！必須先使用 `ask_question`（或條列選單）確認以下項目：**

1. **影片類型與引擎路線**：
   - **A. 品牌 / 產品動效宣傳片（Remotion 引擎）**：適合 SaaS 產品展示、UI 截圖運鏡、Logo 揭示、動態字卡、節拍卡點 Reels。
   - **B. 知識原理 / 數理解說動畫（Manim 引擎）**：適合數學推導、演算法視覺化、架構原理拆解、幾何與流程圖解。
   - **C. 雙引擎爆款短影音（Manim + Remotion 混合引擎）**：以 Manim 繪製核心原理動畫，再由 Remotion 合成 B-roll、詞級同步字幕、轉場與音效。
   - **D. 其他專屬路線導流**：若為「研習片頭片尾／章節卡」導流至 `intro-outro-master`；若為「AI 寫實／動漫多鏡位敘事片」導流至 `comfy-director`。
2. **畫幅規格**：`16:9` 橫式（1920×1080 @30fps）或 `9:16` 直式短影音（1080×1920 @30fps）。
3. **創作協作模式**：
   - **自主全權產出**：由 Agent 自主完成分鏡、視覺設計、程式碼、音效與渲染驗收。
   - **共同確認分鏡**：先確認視覺方向與分鏡時間軸後再進入開發與渲染。

---

## 1. 路線 A：Remotion 電影級動態設計引擎

詳細規範與可複製模板請見 [remotion-motion-craft.md](references/remotion-motion-craft.md) 與 [theme.ts](assets/theme.ts)。

### 不可違背的十大鐵律 (Non-Negotiable Rules)
1. **禁用線性插值與 CSS 動畫**：所有動態必須由 `useCurrentFrame()` 驅動；`interpolate()` 必帶 `extrapolateLeft: "clamp"` 與 `extrapolateRight: "clamp"`；優先使用 `spring()`；亂數必用 `random("seed")`。
2. **複合屬性進場**：禁止單純 fade-in，進場必須同時驅動 2–3 個屬性（`opacity` + `translateY` + `scale`）。
3. **全面錯峰（Stagger）**：列表、單字、卡片進場間隔 3–6 frames，禁止所有元素同時彈出。
4. **退場比進場快**：退場約 10 frames，進場約 20 frames；畫面中任何元素停留 >2 秒須有呼吸微動（sin-wave）。
5. **五層視覺堆疊（由底至頂）**：`背景 Mesh 漸層` ➔ `靜態圖(Ken Burns) / 影片(<OffthreadVideo>)` ➔ `幾何圖形與動態字卡` ➔ `調色盤(Grade)` ➔ `微粒雜訊與暗角(Grain + Vignette)`。
6. **🎨 文字與圖片一體渲染設計鐵律（片頭片尾／海報適用）**：製作片頭（Intro）、章節卡（Chapter）、片尾（Outro）或概念視覺畫面時，**嚴禁僅用純色／網格底圖搭配單調系統預設方塊字**，亦禁止將原 PDF 講義截圖直接放大當主畫面。必須先呼叫 `image-generator`（Nano Banana）或本機 ComfyUI **`Qwen Image 2512`**，將**情境主視覺／講者公仔與多字體立體設計文字（3D 金屬立體字、豪邁書法刷筆字、細黑體膠囊標籤）一併原生渲染成電影級海報底圖**（並經 `read_file` 開圖確認零錯字，個別筆畫微瑕可局部修補），再由動效引擎疊加動態推鏡（Ken Burns）、光束掃過（Shimmer Sweep）、粒子微動與自然人聲配音輸出成片，確保豐富的設計感與高級視覺張力。
7. **🎙️ 自然解說語音旁白規範（台灣口音優先＋多引擎支援）**：影片預設須搭配自然流暢之解說旁白，詳見 [taiwan-tts-guide.md](references/taiwan-tts-guide.md)。
   - **台灣口音／中英夾雜首選**：優先選用 **BreezyVoice**（聯發創新基地，支援注音消歧）、**BlueMagpie-TTS**（OpenFormosa 48kHz 原生中英夾雜），或 **F5-TTS**（5–10 秒零樣本聲音克隆）。
   - **純 CPU 快速備援**：若無獨立顯卡且需快速大量出片，可採用本機 **Kokoro-82M**（`kokoro-onnx` + `misaki[zh]` `version="1.0"`；嚴禁 `1.1` 導致漏字，英文縮寫轉為順口中文音譯如 `PR` ➔ `皮阿`）。
   - **時長與混音鐵律**：各幕時長須比語音多留 `0.5~1.0s` 呼吸空間，混音時音效音量適度降至 `0.35~0.45` 確保人聲清晰。
8. **📝 跨日進度留檔（Progress Log）**：專案暫停或跨多階段交付時，須於專案目錄建立 `PROGRESS_LOG.md`，完整記錄已產出檔案、語音與生圖狀態及明日續接點。
9. **單一設計系統（Theme Single Source of Truth）**：統一管理於 `src/theme.ts`，嚴禁在元件內寫死 Hex 色碼或貝茲曲線；產品宣傳片優先從目標產品擷取真實配色與字體。
10. **敘事三幕與呼吸感**：遵循 `Setup ➔ Beat Moment ➔ Payoff ➔ Settle`。品牌字標落定停留 ≥1s，結尾保留 ≥0.5s 靜止呼吸，不重複同一動效手法。
11. **節拍同步與雙版音軌（Beat Sync）**：有強節奏 BGM 時，轉場與重音對齊真實鼓點瞬态（誤差 ≤3f）；整畫面級大衝擊（Slam）全片 ≤3 次；終渲交付「含 BGM 版」與「純 SFX 版」。
12. **確定性音效合成**：若無現成 SFX 檔，透過 Node 腳本合成 16-bit WAV（whoosh / pop / thump / pad）放入 `public/sfx/`，絕不交付完全無聲的動效片。
13. **9:16 安全區與字幕強制斷行鐵律**：直式短影音關鍵文字與主體須落在垂直中央 75% 區域內，避開平台上下遮擋 UI；**燒錄 ASS/SRT 字幕時，嚴禁讓長句無空格中文溢出左右螢幕邊界**——必須以程式強制每行 $\le 14$ 個全形字插入 `\N` 斷行（單幕最多 2 行、超過則拆分為連續兩幕），搭配兩側邊距 `MarginL/R >= 80`（1080 寬畫布）與 `Fontsize 44–48`。

### Intel 內顯與輸出編碼

若現有流程已將影格交給 FFmpeg 封裝，可先以 `ffmpeg -nostdin -hide_banner -v error -f lavfi -i testsrc2=size=1920x1080:rate=30 -frames:v 12 -c:v h264_qsv -preset medium -global_quality 20 -pix_fmt nv12 -f null -` 試編碼。成功就用相同的 QSV 參數輸出 H.264，失敗則用 `libx264`。Remotion 或 Manim 已直接輸出符合規格的 MP4 時，直接使用該檔。Quick Sync 的加速範圍是 FFmpeg 的 H.264 編碼。

### 強制視覺驗收迴圈 (Verify Loop)
每次渲染後**必須**擷取關鍵幀實際檢視，確認無文字溢位、無未 clamp 殘影、無間距錯誤（避免用 `em` 造成父層字級污染，改用 `px`）：
```bash
npx remotion render src/index.ts <CompId> out/video.mp4 --codec h264 --crf 17
npx remotion still src/index.ts <CompId> out/check_15.png --frame 15 --overwrite
npx remotion still src/index.ts <CompId> out/check_90.png --frame 90 --overwrite
```

---

## 2. 路線 B：Manim 數理與知識解說引擎

詳細架構與修復清單請見 [manim-auto-pipeline.md](references/manim-auto-pipeline.md)。

### 核心架構：Scene Graph + 多幕運鏡
- **多幕結構（Act Structure）**：將腳本拆分為 `Introduction Act`（開場建立主題）➔ `Development Acts`（逐步推演、公式變形、架構展開）➔ `Conclusion Act`（總結亮點）。
- **攝影機引導**：優先使用 `MovingCameraScene` 進行局部縮放聚焦（`self.camera.frame.animate.scale(...).move_to(...)`），而非所有物件擠在同一個平面。
- **節奏控制**：使用 `LaggedStart(..., lag_ratio=0.2)` 產生級聯進場，重要節點加入 `self.wait(1)` 讓觀眾消化。

### 沙盒安全與自動偵錯修復迴圈 (Auto Error-Correction Loop)
1. **安全檢查**：執行前檢查生成的 Python 腳本，嚴禁出現 `exec(`、`eval(`、`__import__(`、`os.system(` 等高風險呼叫。
2. **自動修復迴圈（最多 3 輪）**：
   - 執行 `manim -qm <file>.py <SceneName>` 渲染（測試階段可用 `-ql` 低畫質加速）。
   - 若失敗，解析錯誤訊息（優先自動替換常見棄用 API，如 `ShowCreation` ➔ `Create`、`TextMobject` ➔ `Text`/`MathTex`），修正座標/重疊/語法錯誤後重新渲染，直到成功輸出 MP4。

---

## 3. 路線 C：Manim + Remotion 雙引擎混合管線

結合兩者最強優勢，打造高完播率知識型短影音：
1. **Stage 1（Manim 產出核心視覺）**：依腳本時間軸分段渲染透明或深色背景的數理/原理動畫片段（`.mp4`）。
2. **Stage 2（Remotion 合成包裝）**：將 Manim 片段置入 Remotion `public/`，以 `<OffthreadVideo>` 作為核心素材層，疊加：
   - 詞級時間軸同步的爆款動態字幕（確保落在 9:16 中央 75% 安全區）。
   - 5 層電影級視覺堆疊（Grade + Grain + Vignette）。
   - BGM 節拍轉場與合成 SFX 音效。
3. **Stage 3（視覺驗收與輸出）**：執行關鍵幀截圖檢查並輸出最終成片。
