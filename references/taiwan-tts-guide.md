# 台灣繁體中文與中英夾雜語音合成指南 (Taiwan TTS Guide)

本專案提供 **4 套本機離線語音引擎**，依場景與硬體需求選用：

| 引擎 | 台灣口音自然度 | 中英夾雜 (Code-switching) | 聲音克隆 | 硬體需求 | 適用場景 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **BreezyVoice** (`MediaTek-Research/BreezyVoice`) | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐（支援注音消歧 `[:ㄏㄠ3]`） | ✅ 需參考音檔 | 建議 GPU（CPU 可跑） | 最道地台灣腔 + 專業教學旁白 |
| **BlueMagpie-TTS** (`OpenFormosa/BlueMagpie-TTS`) | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐（原生 Barbet 分詞） | ✅ 內附語者向量 / 克隆 | 建議 GPU（CPU 可跑） | 台灣工程/科技中英夾雜長句 |
| **F5-TTS** (`SWivid/F5-TTS`) | ⭐⭐⭐⭐⭐（依參考音檔） | ⭐⭐⭐⭐ | ✅ 5–10s 零樣本克隆 | 建議 GPU（CPU 可跑） | 複製指定講師/頻道專屬聲線 |
| **Kokoro-82M** (`kokoro-onnx`) | ⭐⭐⭐（偏普通話） | ⭐⭐（英文縮寫需轉中文諧音） | ❌ 固定音色 (`zm_yunxi`) | **純 CPU 秒出** | 無 GPU 環境快速批次出片 |

---

## 1. BreezyVoice（聯發創新基地・台灣口音首選）
- **獨立環境**：`scratch/breezy_venv`（Python 3.10）
- **Windows CPU 注意事項**：
  - `requirements_win.txt` 移除 `deepspeed`、`onnxruntime-gpu` 與 Linux 版 `ttsfrd`，改用 `onnxruntime`（CPU）與 `cn2an`。
  - `cosyvoice/cli/frontend.py` 已內建 `cn2an` fallback，避免 Windows 無法編譯 `pynini` / `WeTextProcessing`。
  - 若 `transformers >= 5.x` 與 `torch 2.3.1` 衝突，需固定 `transformers==4.46.3`。
- **執行範例**：
  ```powershell
  $env:PYTHONUTF8 = "1"
  python single_inference.py `
    --content_to_synthesize "你的繁中與 English 混雜講稿" `
    --speaker_prompt_audio_path ".\data\example.wav" `
    --speaker_prompt_text_transcription "參考音檔逐字稿" `
    --output_path "output.wav"
  ```

---

## 2. BlueMagpie-TTS（OpenFormosa・48kHz 中英夾雜）
- **獨立環境**：`scratch/bluemagpie_venv`（Python 3.11）
- **模型大小**：約 8 GB（首次執行自動從 Hugging Face 下載 `OpenFormosa/BlueMagpie-TTS`）。
- **內附語者向量**：`checkpoints/speaker_centroids.pt` 內含 `hung_yi_lee`（僅限研究/測試用途，正式商用請改用授權語者或自錄音檔克隆）。
- **執行重點**：使用 `PreTrainedTokenizerFast(tokenizer_file=os.path.join(model_dir, "tokenizer.json"))` 載入分詞器，並指定 `device="cuda"` 或 `"cpu"`。

---

## 3. F5-TTS（零樣本台灣聲線克隆）
- **獨立環境**：`scratch/f5_venv`（Python 3.11，`pip install f5-tts soundfile`）
- **執行重點**：提供 5–10 秒乾淨台灣人聲 `.wav`（`ref_file`）與對應逐字稿（`ref_text`），即可透過 `F5TTS(device="cpu"|"cuda").infer(...)` 克隆出自然台灣腔旁白。

---

## 4. Kokoro-82M（超輕量純 CPU 備援）
- **獨立環境**：`scratch/tts_venv`（Python 3.11，`kokoro-onnx` + `misaki[zh]`）
- **鐵律**：必須使用 `misaki.zh.ZHG2P(version="1.0")`（嚴禁 `1.1`），英文縮寫需轉為順口中文（如 `PR` ➔ `代碼合併` 或 `皮阿`）。

---

## 5. 影片混音與時間軸對齊鐵律
- 每幕長度 = `語音實測秒數 + 0.5~1.0s` 呼吸空間（以 `30fps` 換算幀數寫入 `audioMeta.json`）。
- 語音軌道設為 `volume={1.0}`，SFX 音效壓低至 `0.35~0.45`，確保人聲清晰不刺耳。
