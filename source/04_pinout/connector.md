(sec-connector)=
# 连接器布局与信号缩写

## 连接器基本规格

| 项目 | 规格 |
| --- | --- |
| **连接器类型** | LPCAMM2 型，644 位 |
| **Bank 排布** | `A–H`、`J–N`、`P`（14 个 Bank × 46 位） |
| **安装位置** | 核心板底面，沿一条边分布 |
| **电源 / 地引脚** | `VSYS_5V0` × 82，`GND` × 453 |
| **信号引脚** | 105（含 4 个 IO 电压参考输出） |
| **空脚（NC）** | 4 |

## Bank 布局与引脚功能分布图

```{figure} ../_static/04_pinout/connector_bank_layout.png
:alt: 连接器 Bank 布局（俯视）
:align: center

连接器 Bank 布局（俯视）
```

下图按功能着色展示了俯视视角下每个连接器引脚的归属。电源与地引脚呈成组区域分布，载板可直接将 5V 与 GND 铜皮平面铺设在连接器下方；具体到每个引脚号的详细定义见 [完整引脚表（644 针）](sec-pin-table)。

```{figure} ../_static/04_pinout/connector_pinout_map.png
:alt: 连接器引脚图（俯视；A 行在上，1 号位在左）
:align: center

连接器功能着色引脚图（俯视；A 行在上，1 号位在左）
```

(sec-signal-types)=
## 信号类型与 IO 电平缩写

[完整引脚表](sec-pin-table) 中「类型」和「IO 电平」两列使用的缩写定义如下：

| 缩写 | 含义 |
| --- | --- |
| `I` | 输入到核心板 |
| `O` | 核心板输出 |
| `I/O` | 双向 |
| `P` | 电源输入（`VSYS_5V0`）或 IO 电压参考输出（`VDDIO_*`） |
| `GND` | 电源与信号地 |
| `NC` | 不连接（悬空） |
| `Diff` | 差分对（PCIe / SerDes），交流耦合电容由载板放置 |
| `G0` | IO 组 `VDDIO_G0`：`GPIO1_A00`–`A07`，3.3 V 固定 |
| `G1` | IO 组 `VDDIO_G1`：系统控制信号（复位、启动配置、`GPIO1_A10`），1.8 V 固定 |
| `G3` | IO 组 `VDDIO_G3`：`GPIO0_A00`–`A15`，3.3 V 固定 |
| `G4` | IO 组 `VDDIO_G4`：`GPIO0_A16`–`A23`，3.3 V 固定 |
