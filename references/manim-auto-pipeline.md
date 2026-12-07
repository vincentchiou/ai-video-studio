# Manim Auto-Pipeline & Error-Correction Reference

## 1. Scene Graph 多幕結構範本
```python
from manim import *

class ComposedExplainer(MovingCameraScene):
    def construct(self):
        # Act 1: Setup（建立主題）
        title = Text("核心原理拆解", font_size=48).to_edge(UP)
        self.play(Write(title))
        self.wait(0.8)

        # Act 2: Development（級聯進場 + 攝影機聚焦）
        left_box = RoundedRectangle(corner_radius=0.2, width=4, height=2.5).shift(LEFT * 3.5)
        right_box = RoundedRectangle(corner_radius=0.2, width=4, height=2.5).shift(RIGHT * 3.5)
        arrow = Arrow(left_box.get_right(), right_box.get_left(), buff=0.2)

        self.play(LaggedStart(Create(left_box), GrowArrow(arrow), Create(right_box), lag_ratio=0.25))
        self.play(self.camera.frame.animate.scale(0.65).move_to(right_box))
        self.wait(1.0)

        # Act 3: Settle（拉回全局）
        self.play(self.camera.frame.animate.scale(1 / 0.65).move_to(ORIGIN))
        self.wait(0.8)
```

## 2. 自動偵錯修復清單 (Auto Error-Correction)
當 `manim` 渲染失敗時，依下列優先順序自動修復並重試（上限 3 次）：
1. **棄用 API 替換**：
   - `ShowCreation(` ➔ `Create(`
   - `TextMobject(` / `TexMobject(` ➔ `Text(` / `MathTex(`
   - `FadeInFrom(` / `FadeInFromDown(` ➔ `FadeIn(..., shift=UP)`
2. **中文字體缺字或方塊**：
   - 指定系統已安裝之繁體中文字體（如 `Text("...", font="Microsoft JhengHei")` 或 `"Noto Sans TC"`）。
3. **LaTeX 編譯錯誤**：
   - 檢查是否漏掉 raw string `r"..."`，或改用 `Text` 搭配 Unicode 數學符號避免環境缺少完整 TeX 套件。
4. **屬性與座標邊界錯誤**：
   - 確認 `VGroup` 內所有成員皆為 `VMobject`，避免混入非向量物件導致報錯。

## 3. 常用渲染指令
- 快速預覽（低畫質 480p15）：`manim -ql scene.py ComposedExplainer`
- 中畫質驗證（720p30）：`manim -qm scene.py ComposedExplainer`
- 正式輸出（1080p60）：`manim -qh scene.py ComposedExplainer`
- 直式 Shorts（1080×1920）：`manim -qh -r 1080,1920 scene.py ComposedExplainer`
