# 静态资源目录

放置自定义 CSS、Logo、产品渲染图、系统框图、开发板接口标注、AXDL 烧录截图、引脚布局图与机械尺寸图等静态资源。

- `axera_logo.png`：侧边栏品牌 Logo。
- `css/custom.css`：表格与配图可读性样式增强。
- `mermaid/`：本地同源 Mermaid / D3 运行时，避免依赖外网 CDN。
- `01_overview/`：核心板外观渲染图与系统架构框图。
- `02_quick_start/`：评估底板正反面接口图与 AXDL 烧录截图。
- `04_pinout/`：LPCAMM2 连接器 Bank 布局与功能着色引脚图。
- `05_hardware_specs/`：四视图机械尺寸图纸、轻量化 3D `.glb` 模型及嵌入式交互 HTML（透明亚克力外壳装配预览）。
- `viewer3d/`：本地同源 WebGL 3D 查看器与嵌入式交互框控制器（按需加载，不依赖外部 CDN）。
- `assistant/`：在线文档问答小助手前端客户端（对接 `docs-assistant` API）。
