(sec-quick-start)=
# A256S 快速上手文档

**版本：V1.2 ｜ 更新日期：2026-12-04**

```{important}
A256S 的 LPDDR5X 有 **32G / 64G / 128G** 三个版本，其中 **32G / 64G 版本板载 eMMC，为 eMMC 启动**；**128G 版本无板载 eMMC，为 SSD 启动**。
```

(sec-qs-interfaces)=
## 一、接口说明

### 底板正面接口

```{figure} ../_static/00_quick_start/carrier_front_interfaces.png
:alt: 底板正面接口说明
:width: 680px
:align: center

图 1 底板正面接口说明
```

底板正面主要接口标注汇总：

| 接口 / 按键 | 标注说明 |
| --- | --- |
| **风扇口（`FAN`）** | 散热风扇接口 |
| **网口（`SFP 10G`）** | 10G SFP+ 光口；使用有线网口需额外配备 SFP 光纤转网线转换器（RJ45） |
| **滑动开关（`SFP/USB`）** | 选择使能 `SFP` 或 `USB3` 功能，切换后需重启生效 |
| **USB3 口（`Type-C`）** | 用于固件烧录及 USB 虚拟串口（ACM）/ 虚拟网卡（NCM）通信 |
| **供电口（`PD IN >70W`）** | USB PD 供电输入口，要求功率大于 70W |
| **PWR 电源按键** | 短按开机 / 长按关机；长按状态下上电可进入烧录模式 |

### 底板背面接口

```{figure} ../_static/00_quick_start/carrier_back_interfaces.png
:alt: 底板背面接口说明
:width: 680px
:align: center

图 2 底板背面接口说明
```

底板背面包含 **PCIe 5.0 NVMe SSD 插槽**与 **10-Pin 调试串口（`DBG`）**。

```{warning}
**调试串口（`DBG 10-Pin`，3.3V TTL，同方向）接线注意**：因底板 `DBG` 丝印按 EC（MCU）视角命名，与 AX8860 相反，左侧前 3 脚接 USB 转串口工具时请**同向直连（`TX` 接 `TX`、`RX` 接 `RX`、`GND` 接 `GND`）**：

- 丝印 `TX`（Pin10） → 接工具 `TX`（8860 RX）
- 丝印 `RX`（Pin9） → 接工具 `RX`（8860 TX）
- 丝印 `GN`（Pin8） → 接工具 `GND`

其余引脚（CN5 Pin 7~1，左 → 右）：`RST / NC / GND / DIO / CLK / B0 / 3V`。
```

(sec-qs-materials)=
## 二、准备物料

- **串口转接线**：3.3V TTL，用于串口连接；接底板 `DBG` 口时注意 `TX` 接 `TX`、`RX` 接 `RX`、`GND` 接 `GND`。
- **USB3 数据线**：用于固件烧录及 USB3 通信。
- **PD 供电**：输出功率大于 **70W**。
- **SFP 光纤转网线转换器（RJ45）**：如需使用有线网口时额外准备。

(sec-qs-flashing)=
## 三、固件烧录

1. 先获取 **AXDL** 工具，下载与目标开发板匹配的 `.axp` 固件。

   ```{important}
   **128G 版本无板载 eMMC，烧录前必须搭载 SSD。**
   ```

2. 双击 `AXDL.exe` 运行工具，单击工具栏中的 **AXP 加载按钮**，选择准备好的 `.axp` 固件。

   ```{figure} ../_static/00_quick_start/axdl_load_axp.png
   :alt: AXDL 工具栏加载 .axp 固件
   :align: center

   图 3 AXDL 工具栏加载 `.axp` 固件
   ```

3. 单击工具栏中的 **“开始”** 按钮。

   ```{figure} ../_static/00_quick_start/axdl_start_download.png
   :alt: AXDL 工具栏点击“开始”按钮
   :align: center

   图 4 AXDL 工具栏点击“开始”按钮
   ```

4. 使用数据线将开发板的 **USB3** 口接入电脑。
5. **拔掉电源，长按 `PWR` 键，再接入电源**；待进入烧录流程后，方可松开 `PWR` 键。

(sec-qs-peripherals)=
## 四、外设使用

### 4.1 接口与按键 / 开关说明

- **`PWR` 电源按键**：短按开机，长按关机（烧录固件时，拔掉电源长按 `PWR` 键再接入电源即可进入烧录模式）。
- **`SFP` 与 `USB3` 切换**：`SFP` 和 `USB3` 通过滑动开关选择使能 `SFP` 或者 `USB3` 功能，**重启生效**。
- **有线网口（`SFP 10G`）**：如果使用网口，需要额外使用 SFP 光纤转网线转换器（RJ45），并将滑动开关拨至 `SFP` 档后**重启生效**。
- **调试串口（`DBG 10-Pin`）**：3.3V TTL 电平；因底板 `DBG` 丝印按 EC（MCU）视角标注，与 AX8860 相反，连接 USB 转串口工具时请直连（底板丝印 `TX` 接工具 `TX`、`RX` 接工具 `RX`、`GN` 接工具 `GND`）。

### 4.2 USB3 从 ACM 切换至 NCM（用于通过 USB3 传文件）

系统启动后 USB3 默认启用 **ACM（虚拟串口）**。如需通过 USB3 虚拟网卡向板卡传输文件，可将其切换为 **NCM 虚拟网卡模式**。

```{warning}
**前提条件**：滑动开关已拨至 `USB` 档并重启生效；使用 USB3 数据线连接板卡 USB3 口与主机；以下命令请通过**独立调试串口（`DBG`）以 `root` 执行**（不要在即将被停止的 USB ACM 串口中执行）。
```

#### 1. 板卡端：停止 ACM、启动 NCM 并手动配置 IP

> 注：`usb-ncm.sh` 不配置固定 IP，网段可自由指定（不与现有网络冲突、板卡与主机同网段即可）。以下以 `192.168.77.0/24` 为例：

```bash
/soc/scripts/usb-acm.sh stop
/soc/scripts/usb-ncm.sh start

ip addr add 192.168.77.2/24 dev ncm0
ip link set ncm0 up
```

启动成功后脚本输出接口名和协商速率（如 `interface: ncm0`、`speed: super-speed`；若显示 `high-speed` 表示当前为 USB2 速率，请检查主机接口与线缆）。

#### 2. 主机端：驱动与同网段 IP 配置

| 主机系统 | 驱动说明 |
| --- | --- |
| **Windows 11** | 系统内置 `UsbNcm.sys`，自动识别为 **“UsbNcm Host Device”**。 |
| **Windows 10 (2004+)** | 若未自动安装，在设备管理器右键设备 → 更新驱动程序 → 浏览我的电脑 → 从可用驱动程序列表中选取 → 网络适配器 → Microsoft → 选择 **“UsbNcm Host Device”**。 |
| **Linux** | 使用内核内置 `cdc_ncm` 驱动，自动识别为 USB 网卡。 |

将主机端该 USB 网卡的 IPv4 地址设为与板卡同一网段的任意未占用地址（如对应示例设为 `192.168.77.1`，子网掩码 `255.255.255.0`，网关和 DNS 留空），执行 `ping` 确认连通。

#### 3. 通过网口传输文件（示例：SCP）

```bash
scp local_file root@192.168.77.2:/tmp/   # replace IP with board IP
```

Windows 下也可使用 PowerShell `scp`、WinSCP 或 MobaXterm 等工具连接板卡 IP 传输文件。

#### 4. 恢复默认 ACM（可选）

```bash
ip addr flush dev ncm0
ip link set ncm0 down
/soc/scripts/usb-ncm.sh stop
/soc/scripts/usb-acm.sh start
```
