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

**A256S** 是爱芯元智基于 **AX8860P** 推出的边缘 AI 核心板，在 ``78 × 78 mm`` 的紧凑尺寸内集成了 SoC、最高 128 GB 的 256-bit LPDDR5X 内存、板载存储与全部电源转换，通过 644 针 LPCAMM2 型连接器与载板连接，仅需单一 5V 供电。本站收录 A256S 快速上手指南与完整硬件产品规格书。

.. figure:: _static/01_overview/a256s_module.png
   :alt: A256S AI 核心板外观图
   :width: 420px
   :align: center

   A256S AI 核心板（快速上手 V1.2 ｜ 产品规格书 V1.1）

按使用与设计任务速查
--------------------

.. list-table::
   :header-rows: 1
   :widths: 35 65

   * - 你想了解什么
     - 对应章节
   * - 开发板开箱接线、DBG 串口连线、AXDL 固件烧录与 USB3 NCM 传文件
     - :doc:`00_quick_start/index`
   * - 芯片算力、内存容量、规格参数与多模组典型负载
     - :doc:`01_overview/index`
   * - 核心板整体功能框图与板面/底面器件布局
     - :doc:`02_architecture/index`
   * - PCIe 5.0 / AXLink、共享 SerDes、USB、以太网、GPIO 复用及启动模式配置
     - :doc:`03_interfaces/index`
   * - 644 针 LPCAMM2 连接器布局、信号缩写及完整引脚检索表
     - :doc:`04_pinout/index`
   * - 5V 电源供电能力、IO 电平域、参考电压及结温/散热要求
     - :doc:`05_power_thermal/index`
   * - 外形尺寸、安装孔位置、器件限高及四视图机械图纸
     - :doc:`06_mechanical/index`

.. toctree::
   :maxdepth: 1
   :caption: 文档信息

   release_notes
   preface

.. toctree::
   :maxdepth: 2
   :caption: 快速上手

   00_quick_start/index

.. toctree::
   :maxdepth: 2
   :numbered: 3
   :caption: 产品规格
   :name: Contents

   01_overview/index
   02_architecture/index
   03_interfaces/index
   04_pinout/index
   05_power_thermal/index
   06_mechanical/index
