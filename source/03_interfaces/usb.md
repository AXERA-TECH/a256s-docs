(sec-usb)=
# USB

核心板提供 **1 个 USB 3.0 端口**：

**表 3-3 USB 信号**

| 信号 | 说明 |
| --- | --- |
| `PCIE3_USB3_USXGMII_TX0/RX0` | SuperSpeed（5 Gbps），仅当共享 SerDes 配置为 USB 3.0 模式时有效 |
| `USB_DP` / `USB_DM` | 同一端口的 USB 2.0 信号对，3.3V |

- **双角色**：支持 Host 或 Device。
- 共享 SerDes 分配给 PCIe 3.0 或 10GbE 时，该端口仍可通过 `USB_DP` / `USB_DM` 以 **USB 2.0（480 Mbps）** 工作。
- 连接器上没有第二个 USB 端口，需要更多端口时在载板上使用 Hub 或 PCIe USB 控制器。
