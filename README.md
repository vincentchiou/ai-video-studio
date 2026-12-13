# 🎬 ai-video-studio

AI 影片動畫全能生成工作坊（Unified Programmatic & Motion Video Studio）。

整合六大 GitHub 開源專案工程實踐（`remotion-claude-skill`、`claude-remotion-skill`、`video-shotcraft`、`manim-ai-video-gen`、`manim-video-generator`、`shorts-project`），提供零亂碼、4K 向量級、幀級精準控制之雙引擎自動化影片製作系統。

## 核心特色
- **強制前置詢問閘門**：啟動時先確認影片路線（Remotion / Manim / 雙引擎 / 導流）、畫幅（16:9 / 9:16）與協作模式。
- **路線 A（Remotion 電影級動效）**：五層視覺堆疊、12 項動畫原則、Spring 物理、Nano Banana 原創無字插畫重繪鐵律、Intel QSV 硬體編碼偵測與強制 `still` 關鍵幀驗收。
- **路線 B（Manim 數理架構動畫）**：Scene Graph 多幕架構、`MovingCameraScene` 運鏡、沙盒安全檢查與最多 3 輪自動偵錯修復迴圈。
- **路線 C（Manim + Remotion 雙引擎短影音）**：Manim 核心原理動畫 + Remotion 爆款動態字幕（9:16 中央 75% 安全區）、合成音效與台灣繁中自然旁白。
- **台灣繁體中文自然語音（TTS）**：支援 BreezyVoice、BlueMagpie-TTS、F5-TTS 與 Kokoro-82M（詳見 [references/taiwan-tts-guide.md](references/taiwan-tts-guide.md)）。

## 目錄結構
- `SKILL.md`：核心技能規範與工作流
- `references/remotion-motion-craft.md`：Remotion Spring 預設與 12 項動畫原則對照
- `references/manim-auto-pipeline.md`：Manim 多幕模板與自動除錯清單
- `references/taiwan-tts-guide.md`：台灣繁中自然語音合成指南
- `assets/theme.ts`：Remotion 單一設計系統模板
- `ai-video-studio_使用說明書與範例圖解.docx`：圖文並茂使用說明書
