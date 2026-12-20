(sec-serdes)=
# 共享 SerDes：PCIe 3.0 / USB 3.0 / 10GbE

核心板提供一条共享 SerDes 通道 `PCIE3_USB3_USXGMII_TX0/RX0_P/M`，带独立参考时钟输入 `PCIE3_PHY3_REFCLK_P/M`，由软件配置为以下模式之一：

**表 3-2 共享 SerDes 模式**

| 模式 | 功能 |
| --- | --- |
| **PCIe 3.0 x1** | Root Complex 或 Endpoint |
| **USB 3.0** | USB 端口的 SuperSpeed 信号对（见 [USB](sec-usb)） |
| **10GbE** | `10GBASE-R`（接 SFP+ 模块）、`USXGMII`（10G / 5G / 2.5G / 1G / 100M，接外部 PHY）、`2500BASE-X`，或 `SGMII`（1G / 100M / 10M） |

载板可通过模式开关把该通道在 **USB 3.0 接口**与 **10GbE（SFP+ 接口）**之间切换。

```{note}
与 PCIe 5.0 一样，共享 SerDes 的差分线在核心板上未放置交流耦合电容，详见 [PCIe 5.0 / AXLink](sec-pcie) 中的载板设计注意事项。
```
