(sec-mechanical)=
# 机械尺寸与图纸

核心板整体外形尺寸为 **78.0 × 78.0 × 7.6 mm**。本页提供 **A256S 核心板在线 3D 交互模型**、关键结构尺寸摘要以及顶/底/前/侧四视图机械图纸。

## 3D 交互模型

下方 3D 交互视图由 `3D_8860SOM_3106B_202612181730.step`（2026-12-18 版）轻量化转换生成，保留正反面器件与底面 644 针 LPCAMM2 连接器结构及真实配色。点击按钮即可在页面内 360° 旋转、缩放及切换顶/底/前/侧视角查看。

```{raw} html
<div
  class="a256s-3d-viewer"
  data-model-url="../_static/05_hardware_specs/a256s_som.glb"
  data-engine-url="../_static/viewer3d/a256s-3d-viewer.js"
  data-poster-url="../_static/01_overview/a256s_module.png"
  data-model-label="3D_8860SOM_3106B_202612181730（78.06 × 78.00 mm）"
  data-model-size="3.7 MB GLB"
></div>
```

```{tip}
**原始 CAD 模型下载**：如需在 SolidWorks、Altium Designer、Fusion 360 或 KiCad 中进行结构干涉检查，请下载原始 STEP 压缩包：
[3D_8860SOM_3106B_202612181730.step.zip（6.8 MB，GitHub Release）](https://github.com/AXERA-TECH/a256s-docs/releases/download/hardware-3d-20261218/3D_8860SOM_3106B_202612181730.step.zip)

如需进一步评估外壳装配关系，请继续查阅 [透明亚克力外壳装配预览](sec-acrylic-enclosure)。
```

## 关键尺寸摘要

下表汇总了《A256S 产品规格书 V1.1》机械图纸（`3D_8860_SOM_20261020.step`）中的关键参考尺寸，完整安装孔位置、直径、器件限高与连接器位置见下方四视图图纸：

| 项目 | 规格数值 |
| --- | --- |
| **PCB 尺寸** | `78.00 × 78.00 × 1.60 mm`（四角圆角 `R3.5`） |
| **核心板本体尺寸（含上下器件，不含插座）** | `78.06 × 78.00 × 7.57 mm`（顶面器件最高 `4.84 mm`，底面器件最高 `1.13 mm`） |
| **载板连接器插座额外高度** | 底面下方增加 `1.69 mm` |
| **上方安装孔间距（左-中 / 中-右）** | `36.36 mm` / `36.36 mm` |
| **下方安装孔间距** | `71.00 mm`（距底边 `3.50 mm`） |
| **上下安装孔纵向间距** | `62.98 mm` |
| **SoC 封装尺寸与高度** | AX8860：`35 × 35 mm`，高度 `2.00 mm` |

## 四视图机械图纸

```{figure} ../_static/05_hardware_specs/mechanical_drawing.png
:alt: A256S 机械图 — 顶视、底视、前视与侧视（mm）
:align: center

A256S 机械尺寸图 — 顶视、底视、前视与侧视（单位：mm）
```
