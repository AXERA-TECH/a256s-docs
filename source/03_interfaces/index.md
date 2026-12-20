(sec-interfaces)=
# 核心板接口与设计指南

本章面向载板硬件工程师，系统说明 A256S 核心板经 644 针 LPCAMM2 连接器引出的全部高速互联、网络、低速复用外设及系统控制接口。文中所有信号名均与 [完整引脚表](sec-pin-table) 保持一致。

```{toctree}
:maxdepth: 1

high_speed
gpio_peripherals
system_control
```

**本章内容**

- **[高速互联与网络](sec-high-speed)**：3 路 PCIe 5.0 x4 / AXLink 1.0（含 x8 合并、REFCLK 与交流耦合电容要求）、共享 SerDes（PCIe 3.0 / USB 3.0 / 10GbE）、USB 3.0 / 2.0 及 10GbE / RGMII 以太网接口。
- **[GPIO 与外设复用](sec-gpio)**：32 路 3.3V + 1 路 1.8V GPIO 电压域分组、`VDDIO_*` 参考电压防倒灌规范及完整外设引脚分配。
- **[系统控制与启动模式](sec-sysctrl)**：复位与下载控制信号、板载 10 位 ADC 分配情况，以及 eMMC / QSPI NOR / PCIe 5.0 x8 Endpoint / 下载模式逐位配置规范。
