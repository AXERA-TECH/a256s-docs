(sec-architecture)=
# 系统框图

图 2-1 为核心板俯视示意。LPCAMM2 型连接器与 LPDDR5X 位于底面，DC-DC 电源位于顶部边缘。**eMMC 与 QSPI NOR 共用一组引脚，同一块核心板只贴装其中一种。**

```{figure} ../_static/02_architecture/system_block_diagram.png
:alt: A256S 系统框图（俯视，连接器位于底面）
:align: center

图 2-1 A256S 系统框图（俯视，连接器位于底面）
```

核心板内部主要功能分区如下：

- **计算核心**：AX8860P（16× Arm Cortex-A55 @ 1.65 GHz、256 TOPS FP4 NPU、8K 视频编解码）。
- **内存子系统**：256-bit LPDDR5X，支持 32 / 64 / 128 GB 容量配置。
- **板载存储**：eMMC 5.1 或 QSPI NOR Flash（引脚复用，出厂按料号二选一贴装）。
- **板载供电**：顶面边缘 DC-DC 电源转换电路，由单路 5V 输入产生并排序全部 SoC、内存与 IO 电源轨。
- **对外互联**：底面 644 针 LPCAMM2 型连接器引出 3× PCIe 5.0 x4 / AXLink 1.0、1 路共享 SerDes（PCIe 3.0 / USB 3.0 / 10GbE）、USB 2.0、32 路 3.3V GPIO（复用 UART / SPI / I²C / I²S / RGMII / PWM）、系统控制（复位与启动配置）以及 5V / GND 电源引脚。
- **状态指示**：板载 `PWR LED` 与 `STATUS LED`。
