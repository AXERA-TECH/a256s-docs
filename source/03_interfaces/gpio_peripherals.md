(sec-gpio)=
# GPIO 与外设复用

## GPIO 电压域分组

连接器共引出 **32 路 3.3 V GPIO**（固定 3.3 V，分为三个 IO 组），以及 **1 路 1.8 V GPIO（`GPIO1_A10`）**。其中 `GPIO1_A10` 属于系统控制域（`G1`），`G1` 仅包含复位、启动配置和 `GPIO1_A10`。

| IO 分组 | 引脚范围 | 引脚数 | IO 电压 | 对应参考电压脚 |
| --- | --- | --- | --- | --- |
| **G3** | `GPIO0_A00`–`A15` | 16 | 3.3 V，固定 | `VDDIO_G3`（`P27`） |
| **G4** | `GPIO0_A16`–`A23` | 8 | 3.3 V，固定 | `VDDIO_G4`（`P26`） |
| **G0** | `GPIO1_A00`–`A07` | 8 | 3.3 V，固定 | `VDDIO_G0`（`P29`） |
| **G1（系统控制域）** | `GPIO1_A10`（含复位与启动配置） | 1 路 GPIO | 1.8 V，固定 | `VDDIO_1V8`（`P28`） |

```{warning}
**防倒灌设计规范（`VDDIO_*` 仅作参考，不是电源输出）**

核心板将各组 IO 电源作为参考引出：`VDDIO_G0`（`P29`）、`VDDIO_G3`（`P27`）、`VDDIO_G4`（`P26`）为 3.3 V，`VDDIO_1V8`（`P28`）为 1.8 V。

载板上的**每个上拉电阻**以及**电平转换器的模组侧供电脚**都应接到对应的参考脚，而不是载板自己的电源：这样可以确保上拉电平随核心板 IO 电源同步建立，避免核心板未上电时电流经 SoC 倒灌。请注意这些引脚仅用于参考，**不可作为对外供电电源使用**。
```

## 外设引脚复用分配

每个 GPIO 均支持多种复用功能。下表按外设维度列出各自占用的引脚；**同一引脚被某个外设占用后，其上的其他复用功能不可再用**。

| 外设 | 信号 | 对应引脚 |
| --- | --- | --- |
| **UART0** | `TXD`、`RXD`、`RTS`、`CTS` | `GPIO0_A22`、`A23`、`A20`、`A21` |
| **UART1** | `TXD`、`RXD`、`RTS`、`CTS` | `GPIO0_A04`、`A05`、`A03`、`A02` |
| **UART2** | `TXD`、`RXD`、`RTS`、`CTS` | `GPIO1_A07`、`A06`、`A01`、`A00` |
| **SPI_M0** | `CLK`、`MOSI`、`MISO`、`CS0`、`CS1` | `GPIO0_A16`、`A17`、`A18`、`A19`、`A20` |
| **SPI_M1** | `CLK`、`MOSI`、`MISO`、`CS0`、`CS1` | `GPIO1_A02`、`A00`、`A01`、`A05`、`A03` |
| **I2C0** | `SCL`、`SDA` | `GPIO0_A00`、`A01` |
| **I2C1** | `SCL`、`SDA` | `GPIO0_A11`、`A10` |
| **I2C2** | `SCL`、`SDA` | `GPIO1_A04`、`A03` |
| **I2S 主机（TDM_M）** | `SCLK`、`LRCK`、`SDO`、`SDI0`、`MCLK` | `GPIO1_A02`、`A00`、`A01`、`A03`、`A04` |
| **I2S 从机（TDM_S）** | `SCLK`、`LRCK`、`SDO`、`SDI0` | `GPIO0_A15`、`A12`、`A13`、`A14` |
| **RGMII** | `TXEN`、`TXCLK`、`TXD[3:0]`、`RXDV`、`RXCLK`、`RXD[3:0]`、`MDCK`、`MDIO` | `GPIO0_A02`–`A15` |
| **QSPI** | `CLK`、`SIO[3:0]`、`CS0_N`、`CS1_N` | `GPIO1_A02`、`A00`/`A04`/`A03`/`A01`、`A05`、`A06` |
| **PWM1** | 8 路 | `GPIO1_A00`–`A07` |
| **PWM2** | 8 路（每路二选一引出） | `GPIO0_A00`–`A07` 或 `A16`–`A23`（例如 `PWM2_1 = A00` 或 `A16`） |
| **PWM3** | 8 路 | `GPIO0_A08`–`A15` |
| **FAN_TACH_IN** | 风扇测速输入 | `GPIO0_A21` |
| **CLK_AUX0 / 1 / 2** | 时钟输出 | `GPIO1_A05`、`GPIO1_A06`、`GPIO0_A20` |
| **EPHY_CLK、EPHY_RSTN** | 25 MHz 输出、外部 PHY 复位 | `GPIO0_A00`、`A01` |
| **SGMII_MDCK / SGMII_MDIO** | 10GbE PHY 管理接口 | `GPIO1_A06`、`A07` |
| **EMMC_PWR_EN** | eMMC 电源使能 | `GPIO1_A07` |

```{note}
板载 QSPI NOR（若贴装）使用的是 SoC 与 eMMC 复用的第二个 QSPI 控制器，因此 `GPIO1_A00`–`A06` 上的 QSPI 复用功能核心板自身不占用，载板可自由使用。
```

如需逐针查看每个引脚的完整复用功能列表，请参阅 [完整引脚表](sec-pin-table)。
