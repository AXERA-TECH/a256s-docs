(sec-high-speed)=
# 高速互联与网络

本节集中说明核心板对外引出的 **PCIe 5.0 / AXLink 1.0**、**共享 SerDes**、**USB** 与 **以太网** 接口定义及载板高速走线注意事项。

(sec-pcie)=
## PCIe 5.0 与 AXLink 1.0

核心板提供 **3 路 PCIe 5.0 x4** 接口 `PHY0`、`PHY1`、`PHY2`，分别由控制器 `PCIe5-0`、`PCIe5-1`、`PCIe5-2` 驱动；其中 **`PCIe5-0` 可工作在 x8 模式，合并 `PHY0 + PHY1`**。每路在连接器上引出的信号如下：

| 信号名 | 数量 | 方向 | 说明 |
| --- | --- | --- | --- |
| `PCIE5_PHYn_TX[3:0]_P/M` | 4 对 | 输出 | 发送通道 0–3 |
| `PCIE5_PHYn_RX[3:0]_P/M` | 4 对 | 输入 | 接收通道 0–3 |
| `PCIE5_PHYn_REFCLK_P/M` | 1 对 | **输入** | 100 MHz 参考时钟，由载板提供 |

### 工作模式与典型用法

- **双角色支持**：每路均可配置为 **Root Complex** 或 **Endpoint**。
- **x8 合并模式（控制器 `PCIe5-0`）**：`lane 0–3` 对应 `PHY0` 通道 0–3，`lane 4–7` 对应 `PHY1` 通道 0–3，同时支持整体反序；`PHY0`、`PHY1` 两路 `REFCLK` 均须由载板**同源提供**；工作在 x8 模式时，控制器 `PCIe5-1` 不可用。
- **AXLink 1.0 芯片间互联**：每路也可复用同样的 4 条通道运行 **AXLink 1.0** 协议，每通道最高 **32 Gbps**。AXLink 仅用于 AX8860P 芯片之间互联（如整机之间经 MCIO 线缆，或多模组底板上的模组之间），对主机不表现为 PCIe 设备。
- **典型载板用法**：接 M.2 NVMe SSD / 接 MCIO 8i 连接器 / 接 PCIe 主机或第二块模组。

### 载板高速设计硬性要求

```{warning}
**必须由载板提供 100 MHz 参考时钟**：核心板上**没有** PCIe 参考时钟源，每一路使用中的 PCIe 5.0 接口都必须由载板提供 100 MHz `REFCLK`。
```

```{warning}
**交流耦合电容必须由载板放置（且仅放 TX 侧）**：核心板上 PCIe 5.0 / AXLink 与共享 SerDes 的差分线**均未放置交流耦合电容**，SoC 引脚直通连接器。载板须在核心板 **TX 方向**串联交流耦合电容（PCIe 5.0 / AXLink 推荐 **220 nF**）；**RX 方向**由对端器件 TX 侧的电容提供。每条链路只放一颗，不得在两端重复放置。
```

(sec-serdes)=
## 共享 SerDes（PCIe 3.0 / USB 3.0 / 10GbE）

核心板提供 1 条共享 SerDes 通道 `PCIE3_USB3_USXGMII_TX0/RX0_P/M`，配备独立参考时钟输入 `PCIE3_PHY3_REFCLK_P/M`，由软件配置为以下模式之一：

| 模式 | 功能说明 |
| --- | --- |
| **PCIe 3.0 x1** | Root Complex 或 Endpoint |
| **USB 3.0** | USB 端口的 SuperSpeed（5 Gbps）差分信号对 |
| **10GbE** | `10GBASE-R`（接 SFP+ 模块）、`USXGMII`（10G / 5G / 2.5G / 1G / 100M，接外部 PHY）、`2500BASE-X`，或 `SGMII`（1G / 100M / 10M） |

载板可通过模式开关将该通道在 **USB 3.0 接口**与 **10GbE（SFP+ 接口）**之间切换（与评估底板上的 `SFP / USB` 滑动开关对应）。

```{note}
共享 SerDes 差分线同样在核心板上未放置交流耦合电容，请遵循上文相同的 TX 侧串联电容原则。
```

(sec-usb)=
## USB 接口

核心板提供 **1 个 USB 3.0 端口**（支持 Host / Device 双角色）：

| 信号名 | 说明 |
| --- | --- |
| `PCIE3_USB3_USXGMII_TX0/RX0` | SuperSpeed（5 Gbps），仅当共享 SerDes 配置为 USB 3.0 模式时有效 |
| `USB_DP` / `USB_DM` | 同一端口的 USB 2.0 信号对，3.3 V |

- **USB 2.0 始终可用**：即使共享 SerDes 分配给了 PCIe 3.0 或 10GbE，该端口仍可通过 `USB_DP` / `USB_DM` 以 **USB 2.0（480 Mbps）** 模式工作。
- **多口扩展**：连接器上没有第二个 USB 端口，载板需要更多 USB 端口时请使用 USB Hub 或 PCIe USB 控制器。

(sec-eth)=
## 以太网接口

核心板支持 **1 路 10GbE**（经共享 SerDes）和 **1 路千兆 RGMII**（经 `GPIO0` 复用）：

| 端口 | 物理位置 | 支持速率 | 协议与管理接口说明 |
| --- | --- | --- | --- |
| **10GbE** | 共享 SerDes | 10G / 5G / 2.5G / 1G / 100M | `10GBASE-R` / `USXGMII` / `2500BASE-X` / `SGMII`；MDC/MDIO 位于 `GPIO1_A06` / `A07` |
| **RGMII** | `GPIO0_A02`–`A15` | 1G / 100M / 10M | 共占 14 个引脚，与 `UART1`、`I2C1`、`I2S` 从机、`PWM2/3` 复用 |

RGMII 外部 PHY 辅助信号均位于 `GPIO0`：

- `EPHY_CLK`：为外部 PHY 提供 25 MHz 时钟（`GPIO0_A00`）
- `EPHY_RSTN`：外部 PHY 复位（`GPIO0_A01`）
- `RGMII_MDCK` / `RGMII_MDIO`：RGMII 管理接口（`GPIO0_A08` / `GPIO0_A09`）

```{note}
启用 RGMII 会占用 `GPIO0` 共 24 个引脚中的 14 个，对应引脚上复用的其他外设功能（详见 [GPIO 与外设复用](sec-gpio)）随即不可用。
```
