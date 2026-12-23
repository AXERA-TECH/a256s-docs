(sec-quick-start)=
# 开发板快速上手

本章面向首次拿到 **A256S 核心板 + 评估底板** 的开发者，按实际操作顺序串联开箱准备、接口接线、AXDL 固件烧录以及联网/文件传输全流程（对应《A256S 快速上手文档 V1.2》）。

```mermaid
flowchart LR
    A["1. 确认版本与准备物料<br/>32G/64G eMMC 或 128G SSD<br/>PD >70W · USB3 线 · 3.3V 串口线"] --> B["2. 认识底板接口并接线<br/>确认 SFP/USB 滑动开关<br/>DBG 串口同向直连"]
    B --> C["3. AXDL 固件烧录<br/>加载 .axp → 点击开始<br/>拔电长按 PWR 再上电"]
    C --> D["4. 联网与文件传输<br/>SFP+ 转 RJ45 有线网<br/>或 USB3 ACM 切 NCM 传文件"]
    D --> E["5. 内存划分调整<br/>使用 ax-config 按需分配<br/>OS MEM 与 CMM 容量"]
```

```{toctree}
:maxdepth: 1

hardware_setup
firmware_flash
usb_ncm_network
memory_split
```

**本章内容**

- **[硬件准备与接口接线](sec-qs-hardware)**：确认内存与启动版本、准备物料清单、底板正反面接口图解，以及 `PWR` 按键、`SFP/USB` 滑动开关和 `DBG` 调试串口接线规范。
- **[固件烧录（AXDL）](sec-qs-flashing)**：使用 `AXDL.exe` 加载 `.axp` 固件包并进入烧录模式的完整图文步骤。
- **[联网与文件传输](sec-qs-network)**：使用 10G SFP+ 有线网口（配 RJ45 转换器），以及通过 USB3 将默认 ACM 切换为 NCM 虚拟网卡并用 `scp` 传输文件。
- **[内存划分（OS MEM / CMM 调整）](sec-qs-memory-split)**：使用 `ax-config` 查看与调整 A256S 的 OS MEM 和 CMM 内存池比例。
