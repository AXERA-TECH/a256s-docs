(sec-interfaces)=
# 接口说明

本章介绍 A256S 核心板对外引出的高速互联、网络、低速外设与系统控制接口。本章信号名即 [引脚表](sec-pin-table) 中的连接器引脚名。

```{toctree}
:maxdepth: 1

pcie_axlink
shared_serdes
usb
ethernet
gpio_mux
system_control
```

**本章内容**

- **[PCIe 5.0 / AXLink](sec-pcie)**：3 路 PCIe 5.0 x4（支持 x8 合并）与 AXLink 1.0 芯片间互联，含参考时钟与交流耦合电容设计要求。
- **[共享 SerDes：PCIe 3.0 / USB 3.0 / 10GbE](sec-serdes)**：1 路多协议复用 SerDes 通道配置说明。
- **[USB](sec-usb)**：USB 3.0 / USB 2.0 双角色接口说明。
- **[以太网](sec-eth)**：10GbE（共享 SerDes）与 1× RGMII（GPIO0）接口说明。
- **[GPIO 与复用外设](sec-gpio)**：32 路 3.3V + 1 路 1.8V GPIO 分组、IO 参考电压引脚与完整外设引脚分配。
- **[系统控制](sec-sysctrl)**：系统复位、板载 ADC 分配及启动模式配置电阻逐位说明。
