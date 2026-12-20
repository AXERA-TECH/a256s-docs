(sec-gpio)=
# GPIO 与复用外设

连接器引出 **32 路 3.3V GPIO**，分为三个 IO 组，全部固定为 3.3V；另有 **1 路 1.8V GPIO（`GPIO1_A10`）**，属于系统控制组（`G1`），`G1` 仅包含复位、启动配置和 `GPIO1_A10`。

**表 3-5 GPIO 分组**

| 分组 | 引脚数 | IO 电压 |
| --- | --- | --- |
| `GPIO0_A00`–`A15`（`VDDIO_G3`） | 16 | 3.3V，固定 |
| `GPIO0_A16`–`A23`（`VDDIO_G4`） | 8 | 3.3V，固定 |
| `GPIO1_A00`–`A07`（`VDDIO_G0`） | 8 | 3.3V，固定 |

```{warning}
核心板把各组 IO 电源作为参考引出：`VDDIO_G0` 在 `P29`、`VDDIO_G3` 在 `P27`、`VDDIO_G4` 在 `P26`（3.3V），`VDDIO_1V8` 在 `P28`（1.8V，系统控制域）。载板上的每个上拉电阻和电平转换器的模组侧供电脚都应接到对应参考脚，而不是载板自己的电源：这样上拉电平随核心板 IO 电源一起建立，核心板未上电时不会经 SoC 倒灌。**这些引脚仅作参考，不是电源输出。**
```

## 外设引脚分配

每个 GPIO 都有复用功能。表 3-6 列出各外设及其占用的引脚；同一引脚被一个外设占用后，其他功能不可再用。

**表 3-6 外设引脚分配**

| 外设 | 信号 | 引脚 |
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
| **PWM2** | 8 路（每路二选一引出） | `GPIO0_A00`–`A07` 或 `A16`–`A23`（如 `PWM2_1 = A00` 或 `A16`） |
| **PWM3** | 8 路 | `GPIO0_A08`–`A15` |
| **FAN_TACH_IN** | 风扇测速输入 | `GPIO0_A21` |
| **CLK_AUX0 / 1 / 2** | 时钟输出 | `GPIO1_A05`、`GPIO1_A06`、`GPIO0_A20` |
| **EPHY_CLK、EPHY_RSTN** | 25 MHz 输出、PHY 复位 | `GPIO0_A00`、`A01` |
| **SGMII_MDCK / SGMII_MDIO** | 10GbE PHY 的 MDC / MDIO | `GPIO1_A06`、`A07` |
| **EMMC_PWR_EN** | eMMC 电源使能 | `GPIO1_A07` |

```{note}
板载 QSPI NOR（若贴装）使用 SoC 与 eMMC 复用的第二个 QSPI 控制器，`GPIO1_A00`–`A06` 上的 QSPI 复用功能核心板自身不占用，载板可以使用。
```

每个引脚完整的复用功能列表见 [引脚表](sec-pin-table)。
