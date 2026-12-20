(sec-eth)=
# 以太网

核心板支持 **1 路 10GbE**（经共享 SerDes）及 **1 路千兆 RGMII**（经 GPIO0 复用）。

**表 3-4 以太网接口**

| 端口 | 位置 | 速率 | 说明 |
| --- | --- | --- | --- |
| **10GbE** | [共享 SerDes](sec-serdes) | 10G / 5G / 2.5G / 1G / 100M | `10GBASE-R` / `USXGMII` / `2500BASE-X` / `SGMII`；MDC/MDIO 在 `GPIO1_A06`/`A07` |
| **RGMII** | `GPIO0_A02`–`A15` | 1G / 100M / 10M | 14 个引脚，与 `UART1`、`I2C1`、`I2S` 从机、`PWM2/3` 复用 |

辅助信号均在 `GPIO0` 上：

- `EPHY_CLK`：为外部 PHY 提供 25 MHz 时钟（`GPIO0_A00`）
- `EPHY_RSTN`：外部 PHY 复位（`GPIO0_A01`）
- `RGMII_MDCK` / `RGMII_MDIO`：RGMII 管理接口（`GPIO0_A08` / `GPIO0_A09`）

```{note}
使用 RGMII 会占用 `GPIO0` 的 24 个引脚中的 14 个，与之复用的功能（见 [GPIO 与复用外设](sec-gpio)）随即不可用。
```
