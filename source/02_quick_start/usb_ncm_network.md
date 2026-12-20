(sec-qs-network)=
# 联网与文件传输

A256S 评估底板支持通过 **SFP 10G 有线网口** 或 **USB3 虚拟网卡（NCM）** 与主机通信及传输文件。两者共用底板上的 `SFP / USB` 滑动开关，请根据需要选择对应方式。

## 方式一：使用 SFP 10G 有线网口

如需直接接入常规以太网：

1. 将 **SFP 光纤转网线转换器（RJ45）** 插入底板正面的 `SFP 10G` 笼口，并接上网线。
2. 将底板正面的 **`SFP / USB` 滑动开关拨至 `SFP` 档**。
3. **重启开发板**使切换生效。

## 方式二：USB3 从 ACM 切换至 NCM 传文件

系统启动后，USB3 口默认启用 **ACM（虚拟串口）** 模式。若需要通过 USB3 数据线高速向板卡传输模型或文件，可临时切换为 **NCM（USB 虚拟网卡）** 模式。

```{warning}
**切换前必须满足以下前提条件**：

1. 底板 `SFP / USB` 滑动开关已拨至 **`USB` 档并已重启生效**；
2. 已用 **USB3 数据线**连接板卡 USB3 口与主机；
3. 下文板卡端命令请务必通过**独立调试串口（`DBG`）以 `root` 身份执行**——**不要**在即将被停止的 USB ACM 虚拟串口中执行，否则执行到停止 ACM 时终端会断连。
```

### 步骤 1：在板卡端启动 NCM 并配置 IP

`usb-ncm.sh` 不会配置固定 IP，网段可自由指定（只要不与现有局域网冲突、且板卡与主机处于同一网段即可）。以下以 `192.168.77.0/24` 网段为例，在 `DBG` 串口终端中执行：

```bash
/soc/scripts/usb-acm.sh stop
/soc/scripts/usb-ncm.sh start

ip addr add 192.168.77.2/24 dev ncm0
ip link set ncm0 up
```

启动成功后，脚本会输出接口名和 USB 协商速率：

- 若显示 `interface: ncm0`、`speed: super-speed`，说明已工作在 **USB 3.0 速率**。
- 若显示 `high-speed`，表示当前降速为 **USB 2.0 速率**，请检查主机 USB 口规格与数据线。

### 步骤 2：在主机端确认驱动并配置同网段 IP

| 主机操作系统 | 驱动识别与安装说明 |
| --- | --- |
| **Windows 11** | 系统内置 `UsbNcm.sys`，插入后自动识别为 **“UsbNcm Host Device”**。 |
| **Windows 10 (2004+)** | 若未自动安装，打开「设备管理器」→ 右键未知/对应设备 → **更新驱动程序** → **浏览我的电脑** → **从可用驱动程序列表中选取** → **网络适配器** → **Microsoft** → 选择 **“UsbNcm Host Device”**。 |
| **Linux** | 使用内核内置 `cdc_ncm` 驱动，插入后自动识别为 USB 网卡。 |

驱动就绪后，将主机端该 USB 网卡的 IPv4 地址设置为与板卡同网段的任意未占用地址（对应上例配置如下），再执行 `ping 192.168.77.2` 确认连通：

- **IPv4 地址**：`192.168.77.1`
- **子网掩码**：`255.255.255.0`
- **默认网关 / DNS**：留空

### 步骤 3：通过 SCP 传输文件

网络连通后，在主机终端使用 `scp` 将本地文件传输到板卡：

```bash
scp local_file root@192.168.77.2:/tmp/   # 请按实际配置的板卡 IP 替换
```

Windows 环境下同样可直接使用 PowerShell 自带的 `scp`，或使用 **WinSCP**、**MobaXterm** 等图形工具连接板卡 IP 传输文件。

### 步骤 4：恢复默认 ACM 模式（可选）

文件传输完毕后，如需将 USB3 切回默认的 ACM 虚拟串口模式，在 `DBG` 串口中执行：

```bash
ip addr flush dev ncm0
ip link set ncm0 down
/soc/scripts/usb-ncm.sh stop
/soc/scripts/usb-acm.sh start
```
