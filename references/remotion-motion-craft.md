# Remotion Motion Craft Reference

## 1. Spring 物理個性預設表
```typescript
import { spring } from "remotion";

// Bouncy：UI 徽章、通知、活潑 Logo
spring({ frame, fps, config: { damping: 12, stiffness: 100 } });

// Snappy：文字進場、卡片揭示、專業商業片
spring({ frame, fps, config: { damping: 14, stiffness: 160, mass: 0.6 } });

// Buttery：背景移動、攝影機推軌、大氣氛圍
spring({ frame, fps, config: { damping: 50, stiffness: 50 } });

// Heavy：大型主體、戲劇性重擊揭示
spring({ frame, fps, config: { damping: 30, stiffness: 80, mass: 3 } });
```

## 2. 迪士尼 12 項動畫原則（Remotion 實作對照）
| 原則 | Remotion 實作方式 |
|---|---|
| **Squash & Stretch** | `spring()` 過衝時反向微調 `scaleX` / `scaleY` |
| **Anticipation** | 主動作前先反向預備（例如 `scale: 1 -> 0.95 -> 1.2`） |
| **Staging** | 透過 `<AbsoluteFill>` 嚴格分層與景深排序 |
| **Follow Through** | 次要元素使用較高 `damping` 並延遲 3–5 frames 啟動 |
| **Slow In / Slow Out** | 優先用 `spring()`；若用 `interpolate()` 必配 `Easing.bezier(...)` |
| **Arcs** | X 與 Y 軸使用不同緩動曲線形成弧線軌跡 |
| **Secondary Action** | 獨立 `<Sequence>` 放置對主動作產生反應的微幅縮放/旋轉 |
| **Timing & Stagger** | 列表/字卡間隔 3–6 frames（約 50–120ms）錯峰進場 |
| **Exaggeration** | 高 `stiffness`（150+）搭配低 `damping` 產生克制但有張力的過衝 |
| **Solid Drawing** | 使用乾淨 SVG 向量路徑，避免平台預設彩色 Emoji 破壞色盤 |
| **Appeal** | 單一主色（Hero Color）原則：同一幀最多一個主視覺焦點使用主色 |

## 3. 五層視覺堆疊結構範本
```tsx
<AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
  {/* Layer 1: 背景 Mesh 漸層或慢速動態紋理 */}
  <BackgroundMesh />

  {/* Layer 2: 核心素材（圖片必加 Ken Burns；影片必用 OffthreadVideo） */}
  <OffthreadVideo src={staticFile("clip.mp4")} />

  {/* Layer 3: 動態字卡、圖表與主體元件（錯峰進場 + 呼吸微動） */}
  <MainTypographyAndGraphics />

  {/* Layer 4: 統一調色遮罩 (Color Grade) */}
  <ColorGradeOverlay />

  {/* Layer 5: 電影微粒雜訊與暗角 (Grain + Vignette) */}
  <GrainAndVignette />
</AbsoluteFill>
```

## 4. 常見地雷防呆清單
- ❌ 不可使用 CSS `transition` 或 `@keyframes`（無頭瀏覽器逐幀渲染必閃爍）。
- ❌ 不可使用 `Math.random()`（改用 `random("unique-seed")` 保證結果可重現）。
- ❌ 不可用 `<Video>` 嵌入 MP4（改用 `<OffthreadVideo>` 確保幀準確性）。
- ❌ 不可在大標題 Flex 容器使用 `em` 當 `gap`（改用明確 `px`）。
- ❌ 3D 場景（`@remotion/three`）不可使用 `useFrame()`，所有旋轉與位移一樣由 `useCurrentFrame()` 驅動。
