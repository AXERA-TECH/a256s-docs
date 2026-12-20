A256S AI 核心板在线文档
=======================

.. raw:: html

   <div class="a256s-hero-badges">
     <span>AX8860P</span>
     <span>256 TOPS</span>
     <span>256-bit LPDDR5X</span>
     <span>最大 128 GB</span>
     <span>3× PCIe 5.0 x4</span>
     <span>USB 3.0</span>
     <span>10GbE</span>
     <span>78 × 78 mm</span>
     <span>单 5V 供电</span>
   </div>

**A256S** 是爱芯元智基于 **AX8860P** 推出的高算力边缘 AI 核心板。核心板在 ``78 × 78 mm`` 的尺寸内集成了 SoC、最高 128 GB 的 256-bit LPDDR5X 内存、板载存储与全部电源转换，通过 644 针 LPCAMM2 型连接器与载板互联，仅需单一 5V 供电，适用于端侧大模型推理、多路视频智能、机器人与私有 AI 设备。

.. figure:: _static/01_overview/a256s_module.png
   :alt: A256S AI 核心板外观图
   :width: 400px
   :align: center

   A256S AI 核心板

推荐阅读路径
------------

根据你当前的角色与任务，直接进入对应章节：

.. list-table::
   :header-rows: 1
   :widths: 22 43 35

   * - 角色 / 场景
     - 典型任务
     - 推荐入口
   * - **选型评估**
     - 了解核心算力、内存带宽、系统架构、版本差异与大模型负载能力
     - :doc:`01_overview/index`
   * - **开发板上手**
     - 准备物料、确认底板接口与 DBG 串口接线、AXDL 烧录固件、配置 SFP+ 有线网或 USB3 NCM 传文件
     - :doc:`02_quick_start/index`
   * - **载板硬件设计**
     - 查阅 PCIe 5.0 / AXLink、共享 SerDes、USB / 以太网、GPIO 复用、参考电压与启动模式配置规范
     - :doc:`03_interfaces/index`
   * - **原理图 / PCB 核对**
     - 查看 644 针 LPCAMM2 连接器 Bank 排布、功能着色图及检索完整引脚定义
     - :doc:`04_pinout/index`
   * - **供电、散热与结构**
     - 规划 5V/15A 供电能力、IO 电平域、温控散热方案与外形安装尺寸
     - :doc:`05_hardware_specs/index`

.. toctree::
   :maxdepth: 2
   :numbered: 3
   :caption: 文档目录
   :name: Contents

   01_overview/index
   02_quick_start/index
   03_interfaces/index
   04_pinout/index
   05_hardware_specs/index

.. toctree::
   :maxdepth: 1
   :caption: 附录

   changelog
   safety_legal
