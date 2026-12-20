(sec-pin-table)=
# 完整引脚表（644 针）

本表按 Bank 和位置顺序列出全部 **105 个信号与 IO 电压参考引脚**，并在文末汇总列出 **82 个 `VSYS_5V0`**、**453 个 `GND`** 与 **4 个 `NC`** 的全部编号，支持直接使用浏览器 `Ctrl+F` 搜索定位任意引脚号或信号名。缩写定义见 [信号类型与 IO 电平缩写](sec-signal-types)。

## 信号与 IO 电压参考引脚（105 针）

| 引脚名 | 引脚号 | 类型 | IO 电平 | 说明 |
| --- | --- | --- | --- | --- |
| `PCIE5_PHY0_RX1_M` | `B14` | `I` | `Diff` | PCIe 5.0 PHY0 通道 1 RX- |
| `PCIE5_PHY0_RX0_P` | `B16` | `I` | `Diff` | PCIe 5.0 PHY0 通道 0 RX+ |
| `PCIE5_PHY0_RX2_P` | `B18` | `I` | `Diff` | PCIe 5.0 PHY0 通道 2 RX+ |
| `PCIE5_PHY0_RX3_M` | `B20` | `I` | `Diff` | PCIe 5.0 PHY0 通道 3 RX- |
| `PCIE5_PHY0_RX1_P` | `C14` | `I` | `Diff` | PCIe 5.0 PHY0 通道 1 RX+ |
| `PCIE5_PHY0_RX0_M` | `C16` | `I` | `Diff` | PCIe 5.0 PHY0 通道 0 RX- |
| `PCIE5_PHY0_RX2_M` | `C18` | `I` | `Diff` | PCIe 5.0 PHY0 通道 2 RX- |
| `PCIE5_PHY0_RX3_P` | `C20` | `I` | `Diff` | PCIe 5.0 PHY0 通道 3 RX+ |
| `PCIE5_PHY0_TX0_P` | `E14` | `O` | `Diff` | PCIe 5.0 PHY0 通道 0 TX+ |
| `PCIE5_PHY0_TX1_P` | `E16` | `O` | `Diff` | PCIe 5.0 PHY0 通道 1 TX+ |
| `PCIE5_PHY0_TX2_M` | `E18` | `O` | `Diff` | PCIe 5.0 PHY0 通道 2 TX- |
| `PCIE5_PHY0_TX3_M` | `E20` | `O` | `Diff` | PCIe 5.0 PHY0 通道 3 TX- |
| `PCIE5_PHY0_REFCLK_M` | `E22` | `I` | `Diff` | PCIe 5.0 PHY0 参考时钟输入-（100 MHz，由载板提供） |
| `PCIE3_USB3_USXGMII_RX0_P` | `E41` | `I` | `Diff` | 共享 SerDes 通道 0 RX+：PCIe 3.0 x1、USB 3.0 SuperSpeed 或 10GbE（USXGMII / SGMII） |
| `PCIE3_USB3_USXGMII_TX0_P` | `E43` | `O` | `Diff` | 共享 SerDes 通道 0 TX+：PCIe 3.0 x1、USB 3.0 SuperSpeed 或 10GbE（USXGMII / SGMII） |
| `PCIE3_PHY3_REFCLK_P` | `E45` | `I` | `Diff` | 共享 SerDes（PCIe 3.0 / USB 3.0 / 10GbE）参考时钟输入+（100 MHz，由载板提供） |
| `PCIE5_PHY0_TX0_M` | `F14` | `O` | `Diff` | PCIe 5.0 PHY0 通道 0 TX- |
| `PCIE5_PHY0_TX1_M` | `F16` | `O` | `Diff` | PCIe 5.0 PHY0 通道 1 TX- |
| `PCIE5_PHY0_TX2_P` | `F18` | `O` | `Diff` | PCIe 5.0 PHY0 通道 2 TX+ |
| `PCIE5_PHY0_TX3_P` | `F20` | `O` | `Diff` | PCIe 5.0 PHY0 通道 3 TX+ |
| `PCIE5_PHY0_REFCLK_P` | `F22` | `I` | `Diff` | PCIe 5.0 PHY0 参考时钟输入+（100 MHz，由载板提供） |
| `GPIO1_A00` | `F36` | `I/O` | `3.3 V (G0)` | `QSPI_SIO0` / `UART2_CTSN` / `TDM_M_LRCK` / `SPI_M1_MOSI` / `PG_G0_0` / `PWM1_1` / `GPIO1_A00`（复用功能） |
| `GPIO1_A06` | `F37` | `I/O` | `3.3 V (G0)` | `QSPI_CS1_N` / `UART2_RXD` / `CLK_AUX1` / `PG_G0_6` / `SGMII_MDCK` / `PWM1_7` / `GPIO1_A06`（复用功能） |
| `GPIO1_A01` | `F38` | `I/O` | `3.3 V (G0)` | `QSPI_SIO3` / `UART2_RTSN` / `TDM_M_SDO` / `SPI_M1_MISO` / `PG_G0_1` / `PWM1_2` / `GPIO1_A01`（复用功能） |
| `GPIO1_A10` | `F39` | `I/O` | `1.8 V (G1)` | `RST_N_OUT` / `PG_G1_2` / `PMIC_TRIG_G1_2` / `VDET_G0` / `GPIO1_A10`（复用功能） |
| `PCIE3_USB3_USXGMII_RX0_M` | `F41` | `I` | `Diff` | 共享 SerDes 通道 0 RX-：PCIe 3.0 x1、USB 3.0 SuperSpeed 或 10GbE（USXGMII / SGMII） |
| `PCIE3_USB3_USXGMII_TX0_M` | `F43` | `O` | `Diff` | 共享 SerDes 通道 0 TX-：PCIe 3.0 x1、USB 3.0 SuperSpeed 或 10GbE（USXGMII / SGMII） |
| `PCIE3_PHY3_REFCLK_M` | `F45` | `I` | `Diff` | 共享 SerDes（PCIe 3.0 / USB 3.0 / 10GbE）参考时钟输入-（100 MHz，由载板提供） |
| `PCIE5_PHY1_RX3_P` | `J14` | `I` | `Diff` | PCIe 5.0 PHY1 通道 3 RX+ |
| `PCIE5_PHY1_RX2_P` | `J16` | `I` | `Diff` | PCIe 5.0 PHY1 通道 2 RX+ |
| `PCIE5_PHY1_RX1_P` | `J18` | `I` | `Diff` | PCIe 5.0 PHY1 通道 1 RX+ |
| `PCIE5_PHY1_RX0_P` | `J20` | `I` | `Diff` | PCIe 5.0 PHY1 通道 0 RX+ |
| `GPIO0_A22` | `J24` | `I/O` | `3.3 V (G4)` | `UART0_TXD` / `PWM2_7` / `GPIO0_A22`（复用功能） |
| `GPIO0_A18` | `J25` | `I/O` | `3.3 V (G4)` | `SPI_M0_MISO` / `PWM2_3` / `GPIO0_A18`（复用功能） |
| `GPIO1_A07` | `J27` | `I/O` | `3.3 V (G0)` | `EMMC_PWR_EN` / `UART2_TXD` / `PG_G0_7` / `PMIC_TRIG_G0_0` / `SGMII_MDIO` / `PWM1_8` / `GPIO1_A07`（复用功能） |
| `PCIE5_PHY2_REFCLK_P` | `J36` | `I` | `Diff` | PCIe 5.0 PHY2 参考时钟输入+（100 MHz，由载板提供） |
| `PCIE5_PHY2_RX0_P` | `J38` | `I` | `Diff` | PCIe 5.0 PHY2 通道 0 RX+ |
| `PCIE5_PHY2_RX1_M` | `J40` | `I` | `Diff` | PCIe 5.0 PHY2 通道 1 RX- |
| `PCIE5_PHY2_RX2_M` | `J42` | `I` | `Diff` | PCIe 5.0 PHY2 通道 2 RX- |
| `PCIE5_PHY2_RX3_P` | `J44` | `I` | `Diff` | PCIe 5.0 PHY2 通道 3 RX+ |
| `PCIE5_PHY1_RX3_M` | `K14` | `I` | `Diff` | PCIe 5.0 PHY1 通道 3 RX- |
| `PCIE5_PHY1_RX2_M` | `K16` | `I` | `Diff` | PCIe 5.0 PHY1 通道 2 RX- |
| `PCIE5_PHY1_RX1_M` | `K18` | `I` | `Diff` | PCIe 5.0 PHY1 通道 1 RX- |
| `PCIE5_PHY1_RX0_M` | `K20` | `I` | `Diff` | PCIe 5.0 PHY1 通道 0 RX- |
| `GPIO0_A02` | `K24` | `I/O` | `3.3 V (G3)` | `RGMII_TXEN` / `UART1_CTSN` / `PWM2_3` / `GPIO0_A02`（复用功能） |
| `GPIO0_A03` | `K25` | `I/O` | `3.3 V (G3)` | `RGMII_TXCLK` / `UART1_RTSN` / `PWM2_4` / `GPIO0_A03`（复用功能） |
| `GPIO0_A00` | `K26` | `I/O` | `3.3 V (G3)` | `EPHY_CLK` / `I2C0_SCL` / `VDET_G4` / `PWM2_1` / `GPIO0_A00`（复用功能） |
| `GPIO0_A01` | `K27` | `I/O` | `3.3 V (G3)` | `EPHY_RSTN` / `I2C0_SDA` / `PWM2_2` / `GPIO0_A01`（复用功能） |
| `PCIE5_PHY2_REFCLK_M` | `K36` | `I` | `Diff` | PCIe 5.0 PHY2 参考时钟输入-（100 MHz，由载板提供） |
| `PCIE5_PHY2_RX0_M` | `K38` | `I` | `Diff` | PCIe 5.0 PHY2 通道 0 RX- |
| `PCIE5_PHY2_RX1_P` | `K40` | `I` | `Diff` | PCIe 5.0 PHY2 通道 1 RX+ |
| `PCIE5_PHY2_RX2_P` | `K42` | `I` | `Diff` | PCIe 5.0 PHY2 通道 2 RX+ |
| `PCIE5_PHY2_RX3_M` | `K44` | `I` | `Diff` | PCIe 5.0 PHY2 通道 3 RX- |
| `USB_DM` | `L1` | `I/O` | `3.3 V` | USB 2.0 D-（USB 3.0 端口的 USB 2.0 信号对） |
| `GPIO0_A06` | `L24` | `I/O` | `3.3 V (G3)` | `RGMII_TXD1` / `PWM2_7` / `GPIO0_A06`（复用功能） |
| `GPIO0_A07` | `L25` | `I/O` | `3.3 V (G3)` | `RGMII_TXD0` / `PWM2_8` / `GPIO0_A07`（复用功能） |
| `GPIO0_A05` | `L26` | `I/O` | `3.3 V (G3)` | `RGMII_TXD2` / `UART1_RXD` / `PWM2_6` / `GPIO0_A05`（复用功能） |
| `GPIO0_A04` | `L27` | `I/O` | `3.3 V (G3)` | `RGMII_TXD3` / `UART1_TXD` / `PWM2_5` / `GPIO0_A04`（复用功能） |
| `BOOTMODE0` | `L30` | `I` | `1.8 V (G1)` | 启动配置引脚 0（见 [启动模式配置](tab-boot-mode)）。模组上 47 kΩ 上拉（eMMC 版；NOR 版为下拉）；PCIe x8 Endpoint 启动时载板用 4.7 kΩ 上拉到 `VDDIO_1V8`（`P28`）覆盖。 |
| `BOOTMODE3` | `L31` | `I` | `1.8 V (G1)` | 启动配置引脚 3（见 [启动模式配置](tab-boot-mode)）。模组上 47 kΩ 下拉（eMMC / NOR 版相同）；PCIe x8 Endpoint 启动时载板用 4.7 kΩ 上拉到 `VDDIO_1V8`（`P28`）覆盖。 |
| `GPIO1_A03` | `L33` | `I/O` | `3.3 V (G0)` | `QSPI_SIO2` / `I2C2_SDA` / `TDM_M_SDI0` / `SPI_M1_CS1` / `PG_G0_3` / `PWM1_4` / `GPIO1_A03`（复用功能） |
| `SYS_RSTN` | `L34` | `I` | `1.8 V (G1)` | 低有效系统复位输入。模组上 4.7 kΩ 上拉至 1.8 V。 |
| `USB_DP` | `M1` | `I/O` | `3.3 V` | USB 2.0 D+（USB 3.0 端口的 USB 2.0 信号对） |
| `PCIE5_PHY1_REFCLK_M` | `M12` | `I` | `Diff` | PCIe 5.0 PHY1 参考时钟输入-（100 MHz，由载板提供） |
| `PCIE5_PHY1_TX3_P` | `M14` | `O` | `Diff` | PCIe 5.0 PHY1 通道 3 TX+ |
| `PCIE5_PHY1_TX2_P` | `M16` | `O` | `Diff` | PCIe 5.0 PHY1 通道 2 TX+ |
| `PCIE5_PHY1_TX1_M` | `M18` | `O` | `Diff` | PCIe 5.0 PHY1 通道 1 TX- |
| `PCIE5_PHY1_TX0_M` | `M20` | `O` | `Diff` | PCIe 5.0 PHY1 通道 0 TX- |
| `GPIO0_A09` | `M24` | `I/O` | `3.3 V (G3)` | `RGMII_MDIO` / `PWM3_2` / `GPIO0_A09`（复用功能） |
| `GPIO0_A08` | `M25` | `I/O` | `3.3 V (G3)` | `RGMII_MDCK` / `PWM3_1` / `GPIO0_A08`（复用功能） |
| `GPIO0_A11` | `M26` | `I/O` | `3.3 V (G3)` | `RGMII_RXD2` / `I2C1_SCL` / `PWM3_4` / `GPIO0_A11`（复用功能） |
| `GPIO0_A15` | `M27` | `I/O` | `3.3 V (G3)` | `RGMII_RXCLK` / `TDM_S_SCLK` / `PWM3_8` / `GPIO0_A15`（复用功能） |
| `BOOTMODE2` | `M31` | `I` | `1.8 V (G1)` | 启动配置引脚 2（见 [启动模式配置](tab-boot-mode)）。模组上 47 kΩ 上拉（eMMC 版；NOR 版为下拉）；PCIe x8 Endpoint 启动时载板用 4.7 kΩ 下拉到 `GND` 覆盖。 |
| `GPIO1_A02` | `M33` | `I/O` | `3.3 V (G0)` | `QSPI_CLK` / `TDM_M_SCLK` / `SPI_M1_CLK` / `PG_G0_2` / `PWM1_3` / `GPIO1_A02`。模组上无上下拉。PCIe x8 Endpoint 启动时载板用 4.7 kΩ 下拉（见 [启动模式配置](tab-boot-mode)）。 |
| `GPIO1_A05` | `M34` | `I/O` | `3.3 V (G0)` | `QSPI_CS0_N` / `CLK_AUX0` / `SPI_M1_CS0` / `PG_G0_5` / `PWM1_6` / `GPIO1_A05`。模组上无上下拉。PCIe x8 Endpoint 启动时载板用 4.7 kΩ 上拉至 `VDDIO_G0`（`P29`）（见 [启动模式配置](tab-boot-mode)）。 |
| `PCIE5_PHY2_TX0_P` | `M38` | `O` | `Diff` | PCIe 5.0 PHY2 通道 0 TX+ |
| `PCIE5_PHY2_TX1_P` | `M40` | `O` | `Diff` | PCIe 5.0 PHY2 通道 1 TX+ |
| `PCIE5_PHY2_TX2_M` | `M42` | `O` | `Diff` | PCIe 5.0 PHY2 通道 2 TX- |
| `PCIE5_PHY2_TX3_M` | `M44` | `O` | `Diff` | PCIe 5.0 PHY2 通道 3 TX- |
| `GPIO0_A19` | `N2` | `I/O` | `3.3 V (G4)` | `SPI_M0_CS0` / `PWM2_4` / `GPIO0_A19`（复用功能） |
| `GPIO0_A21` | `N3` | `I/O` | `3.3 V (G4)` | `UART0_CTSN` / `FAN_TACH_IN` / `PWM2_6` / `GPIO0_A21`（复用功能） |
| `GPIO0_A23` | `N4` | `I/O` | `3.3 V (G4)` | `UART0_RXD` / `PWM2_8` / `GPIO0_A23`（复用功能） |
| `PCIE5_PHY1_REFCLK_P` | `N12` | `I` | `Diff` | PCIe 5.0 PHY1 参考时钟输入+（100 MHz，由载板提供） |
| `PCIE5_PHY1_TX3_M` | `N14` | `O` | `Diff` | PCIe 5.0 PHY1 通道 3 TX- |
| `PCIE5_PHY1_TX2_M` | `N16` | `O` | `Diff` | PCIe 5.0 PHY1 通道 2 TX- |
| `PCIE5_PHY1_TX1_P` | `N18` | `O` | `Diff` | PCIe 5.0 PHY1 通道 1 TX+ |
| `PCIE5_PHY1_TX0_P` | `N20` | `O` | `Diff` | PCIe 5.0 PHY1 通道 0 TX+ |
| `GPIO0_A13` | `N24` | `I/O` | `3.3 V (G3)` | `RGMII_RXD0` / `TDM_S_SDO` / `PWM3_6` / `GPIO0_A13`（复用功能） |
| `GPIO0_A12` | `N25` | `I/O` | `3.3 V (G3)` | `RGMII_RXD1` / `TDM_S_LRCK` / `PWM3_5` / `GPIO0_A12`（复用功能） |
| `GPIO0_A10` | `N26` | `I/O` | `3.3 V (G3)` | `RGMII_RXD3` / `I2C1_SDA` / `PWM3_3` / `GPIO0_A10`（复用功能） |
| `GPIO0_A14` | `N27` | `I/O` | `3.3 V (G3)` | `RGMII_RXDV` / `TDM_S_SDI0` / `PWM3_7` / `GPIO0_A14`（复用功能） |
| `BOOTMODE1` | `N31` | `I` | `1.8 V (G1)` | 启动配置引脚 1（见 [启动模式配置](tab-boot-mode)）。模组上 47 kΩ 下拉（eMMC / NOR 版相同）；PCIe x8 Endpoint 启动时载板用 4.7 kΩ 上拉到 `VDDIO_1V8`（`P28`）覆盖。 |
| `BOOT_MODE4` | `N33` | `I` | `1.8 V (G1)` | 下载模式控制。模组上 4.7 kΩ 上拉至 1.8 V（串 1 kΩ）。复位时为低 = USB 2.0 / UART 下载模式；载板若加上拉须接 `VDDIO_1V8`（`P28`）。 |
| `GPIO1_A04` | `N34` | `I/O` | `3.3 V (G0)` | `QSPI_SIO1` / `I2C2_SCL` / `TDM_M_MCLK` / `PG_G0_4` / `PWM1_5` / `GPIO1_A04`（复用功能） |
| `PCIE5_PHY2_TX0_M` | `N38` | `O` | `Diff` | PCIe 5.0 PHY2 通道 0 TX- |
| `PCIE5_PHY2_TX1_M` | `N40` | `O` | `Diff` | PCIe 5.0 PHY2 通道 1 TX- |
| `PCIE5_PHY2_TX2_P` | `N42` | `O` | `Diff` | PCIe 5.0 PHY2 通道 2 TX+ |
| `PCIE5_PHY2_TX3_P` | `N44` | `O` | `Diff` | PCIe 5.0 PHY2 通道 3 TX+ |
| `GPIO0_A16` | `P2` | `I/O` | `3.3 V (G4)` | `SPI_M0_CLK` / `VDET_G3` / `PWM2_1` / `GPIO0_A16`（复用功能） |
| `GPIO0_A17` | `P3` | `I/O` | `3.3 V (G4)` | `SPI_M0_MOSI` / `PWM2_2` / `GPIO0_A17`（复用功能） |
| `GPIO0_A20` | `P4` | `I/O` | `3.3 V (G4)` | `UART0_RTSN` / `SPI_M0_CS1` / `CLK_AUX2` / `PWM2_5` / `GPIO0_A20`（复用功能） |
| `VDDIO_G4` | `P26` | `P` | `3.3 V` | G4 组（`GPIO0_A16`–`A23`）IO 电压参考输出。仅供载板上拉电阻和电平转换器供电脚使用，不是电源输出。 |
| `VDDIO_G3` | `P27` | `P` | `3.3 V` | G3 组（`GPIO0_A00`–`A15`）IO 电压参考输出。仅供载板上拉电阻和电平转换器供电脚使用，不是电源输出。 |
| `VDDIO_1V8` | `P28` | `P` | `1.8 V` | G1 系统控制域 1.8 V 参考输出。载板上 `SYS_RSTN`、`BOOTMODE0–3` 和 `BOOT_MODE4` 的上拉电阻必须接此脚，使其随模组上电，避免倒灌。不是电源输出。 |
| `VDDIO_G0` | `P29` | `P` | `3.3 V` | G0 组（`GPIO1_A00`–`A07`）IO 电压参考输出。仅供载板上拉电阻（含 `GPIO1_A05`/`A02` 启动配置）和电平转换器供电脚使用，不是电源输出。 |

## 电源、地与 NC 引脚汇总

以下汇总了 `VSYS_5V0`（82 针）、`GND`（453 针）和 `NC`（4 针）的全部连接器引脚编号，与上述 105 个信号/参考脚合计 **644 针**。

### `VSYS_5V0`（82 针）

5 V 系统供电输入（82 针），**全部连接**，并均匀接入载板电源平面（见 [电源与散热规范](sec-power-thermal)）。

```text
A1, A2, A3, A4, A5, A6, A7, A8, A9, A10, A11, A12, A24, A25, A26, A27, A28, A29, A30, A31, A32, A33, A34, A35, A36, A37, A38, A39, A40, A41, A42, A43, A44, A45, A46,
B1, B2, B3, B4, B5, B6, B7, B8, B9, B10, B11, B12, B24, B25, B26, B27, B28, B29, B30, B31, B32, B33, B34, B35, B36, B37, B38, B39, B40, B41, B42, B43, B44, B45, B46,
C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12
```

### `GND`（453 针）

电源与信号地（453 针），**全部连接**。

```text
A13, A14, A15, A16, A17, A18, A19, A20, A21, A22, A23,
B13, B15, B17, B19, B21, B22, B23,
C13, C15, C17, C19, C21, C22, C23, C24, C25, C26, C27, C28, C29, C30, C31, C32, C33, C34, C35, C36, C37, C38, C39, C40, C41, C42, C43, C44, C45, C46,
D1, D2, D3, D4, D5, D6, D7, D8, D9, D10, D11, D12, D13, D14, D15, D16, D17, D18, D19, D20, D21, D22, D23, D24, D25, D26, D27, D28, D29, D30, D31, D32, D33, D34, D35, D36, D37, D38, D39, D40, D41, D42, D43, D44, D45, D46,
E1, E2, E3, E4, E5, E6, E7, E8, E9, E10, E11, E12, E13, E15, E17, E19, E21, E23, E24, E25, E26, E27, E28, E29, E30, E31, E32, E33, E34, E35, E36, E37, E38, E39, E40, E42, E44, E46,
F1, F2, F3, F4, F5, F6, F7, F8, F9, F10, F11, F12, F13, F15, F17, F19, F21, F23, F24, F25, F26, F27, F28, F29, F30, F31, F32, F33, F34, F35, F40, F42, F44, F46,
G1, G2, G3, G4, G5, G6, G7, G8, G9, G10, G11, G12, G13, G14, G15, G16, G17, G18, G19, G20, G21, G22, G23, G24, G25, G26, G27, G28, G29, G30, G31, G32, G33, G34, G35, G36, G37, G38, G39, G40, G41, G42, G43, G44, G45, G46,
H1, H2, H3, H4, H5, H6, H7, H8, H9, H10, H11, H12, H13, H14, H15, H16, H17, H18, H19, H20, H21, H22, H23, H24, H25, H26, H27, H28, H29, H30, H31, H32, H33, H34, H35, H36, H37, H38, H39, H40, H41, H42, H43, H44, H45, H46,
J1, J2, J3, J4, J5, J6, J7, J8, J9, J10, J11, J12, J13, J15, J17, J19, J21, J22, J23, J29, J30, J31, J32, J33, J34, J35, J37, J39, J41, J43, J45, J46,
K1, K2, K3, K4, K5, K6, K7, K8, K9, K10, K11, K12, K13, K15, K17, K19, K21, K22, K23, K28, K29, K30, K31, K32, K33, K34, K35, K37, K39, K41, K43, K45, K46,
L2, L3, L4, L5, L6, L7, L8, L9, L10, L11, L12, L13, L14, L15, L16, L17, L18, L19, L20, L21, L22, L23, L28, L29, L32, L35, L36, L37, L38, L39, L40, L41, L42, L43, L44, L45, L46,
M2, M3, M4, M5, M6, M7, M8, M9, M10, M11, M13, M15, M17, M19, M21, M22, M23, M28, M29, M32, M35, M36, M37, M39, M41, M43, M45, M46,
N1, N5, N6, N7, N8, N9, N10, N11, N13, N15, N17, N19, N21, N22, N23, N28, N29, N32, N35, N36, N37, N39, N41, N43, N45, N46,
P1, P5, P6, P7, P8, P9, P10, P11, P12, P13, P14, P15, P16, P17, P18, P19, P20, P21, P22, P23, P24, P25, P30, P31, P32, P33, P34, P35, P36, P37, P38, P39, P40, P41, P42, P43, P44, P45, P46
```

### `NC`（4 针）

不连接（4 针），**保持悬空**。

```text
J26, J28, M30, N30
```
