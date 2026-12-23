(sec-qs-memory-split)=
# 内存划分（OS MEM / CMM 调整）

A256S（AX8860P）板载的 32 GB / 64 GB / 128 GB LPDDR5X 物理内存划分为两部分使用：

- **OS MEM**：Linux 操作系统与常规应用程序（Python、Web 服务、文件缓存等）可用内存；
- **CMM**：NPU 推理与视频编解码等硬件模块使用的连续内存池。

在端侧运行大语言模型（LLM / VLM）或多路视觉流水线时，通常需要根据模型体量调整两者的划分比例。官方推荐使用 **[AX Config（`AXERA-TECH/ax-config`）](https://github.com/AXERA-TECH/ax-config)** 工具完成查询与调整，工具已内置对 `AX8860P` 的完整适配。

## 1. 安装 AX Config

从 [AX Config Releases](https://github.com/AXERA-TECH/ax-config/releases) 下载对应板端系统的预构建安装包，将其拷贝到开发板的空目录中再执行安装（或参考文末从源码自行打包）：

| 板端系统 | 安装包格式 | 支持操作方式 |
| --- | --- | --- |
| **Debian / Ubuntu** | `ax-config_<版本>_all.deb` | 终端菜单 UI（需 `dialog`）或命令行 CLI |
| **Buildroot** | `ax-config_<版本>_cli.tar.gz` | 命令行 CLI（随包内置 ARM64 Bash，不依赖系统 `/bin/bash`） |

```{note}
当板端缺少系统的 `fw_printenv` / `fw_setenv` 时，`.deb` 与 `.tar.gz` 两种安装包均会自动使用随包内置的 ARM64 U-Boot 环境工具，无需联网额外安装；工具沿用板级 `/etc/fw_env.config`。
```

### Debian / Ubuntu 安装

```bash
# 在安装包所在目录执行（联网时 APT 会自动补齐依赖，离线安装请提前备齐依赖）
sudo apt install ./ax-config_*_all.deb

# 如需使用终端图形菜单 UI，额外安装 dialog（可选）
sudo apt install dialog
```

### Buildroot 安装

以 `root` 身份直接解压到根目录即可：

```bash
tar -xzf ax-config_*_cli.tar.gz -C /
ax-config -h
```

### 自行从源码打包（可选）

若需从仓库最新源码构建安装包，可在任意 Linux 主机上执行（无需交叉编译）：

```bash
git clone https://github.com/AXERA-TECH/ax-config.git
cd ax-config

# 打包 Debian / Ubuntu 安装包（产物输出至 dist/）
sudo apt install build-essential debhelper dpkg-dev
bash build-deb.sh

# 或打包 Buildroot 纯 CLI 包（产物输出至 dist/）
bash build-buildroot.sh
```

## 2. 查看当前内存配置

在开发板终端执行以下命令查看 DDR 容量、已保存的 OS MEM / CMM 配置及当前运行态 CMM（`root` 用户可省略 `sudo`）：

```bash
# 查看 DDR 容量、已保存 OS MEM / CMM 划分与运行态 CMM
sudo ax-config performance memory-split --show

# 仅查看 DDR 信息与容量来源
sudo ax-config performance memory-split ddr --show
```

也可以用 Linux 原生命令分别核对当前已生效的系统内存与运行态 CMM 分区：

```bash
free -m
cat /proc/ax_proc/mem_cmm_info
```

## 3. 调整 OS MEM 与 CMM

AX Config 提供 **命令行（CLI）** 与 **终端菜单（UI）** 两种调整入口，均以整数 **MiB** 为单位，且自动按总容量互补计算（要求 `OS MEM + CMM = 目标总量`）。

### 方式一：命令行调整（推荐）

以下命令以 32 GB / 64 GB 板卡常见划分为例，请按手中 A256S 的实际内存容量与模型需求替换数值：

```bash
# 按目标 OS MEM 调整（例如设 OS MEM 为 8192 MiB，其余自动分配给 CMM；确认保存后默认重启）
sudo ax-config performance memory-split --os-mem 8192

# 或直接指定目标 CMM（例如设 CMM 为 24576 MiB，其余自动分配给 OS MEM）
sudo ax-config performance memory-split --cmm 24576

# 保存并回读校验，但暂不立即重启（适合批量脚本或稍后手动重启）
sudo ax-config performance memory-split --os-mem 8192 --no-reboot

# 交互式文字菜单（无需安装 dialog，按提示依次选择 DDR / OS MEM / CMM）
sudo ax-config performance memory-split
```

常用参数速查：

| 参数 | 说明 |
| --- | --- |
| `--show` | 展示 DDR 容量与来源、已保存 OS MEM / CMM 及下限、运行态 CMM |
| `--os-mem <MiB>` | 设置目标 OS MEM，按总量自动互补计算 CMM |
| `--cmm <MiB>` | 设置目标 CMM，按总量自动互补计算 OS MEM |
| `--no-reboot` | 写入并回读校验通过后不自动重启，延后至手动重启时生效 |
| `--yes` | 跳过交互确认，直接接受保存及所选重启策略 |
| `--total-mem <MiB>` | 仅在无硬件 DDR 容量接口时临时指定本次分配的总量（不持久化） |

更多帮助可通过 `ax-config performance memory-split -h` 与 `ax-config performance memory-split ddr -h` 查看（查看帮助无需 `root` 权限）。

### 方式二：终端图形菜单 UI（Debian / Ubuntu）

安装 `dialog` 后执行：

```bash
sudo ax-config
```

在主菜单中依次进入 **Performance → Memory Split**，使用方向键移动、Tab 切换按钮、Enter 确认、Esc 返回即可在同页查看 DDR 信息并修改 OS MEM / CMM（建议终端窗口不小于 80 列 × 24 行）。

## 4. AX8860P 平台规则与注意事项

- **容量边界与总量约束**：
  - `AX8860P` 最低要求 **`OS MEM ≥ 512 MiB`**、**`CMM ≥ 1 MiB`**；若当前布局包含 `adaptive` 池，目标 CMM 还必须大于 `adaptive` 池容量（保留 `adaptive` 大小并整体平移）。
  - 所有入口统一要求 `OS MEM + CMM = 本次目标总量`，不允许留出未分配空洞。
- **DDR 容量只读与手工指定**：
  - 若设备树提供有效的 `chosen/axera,ddr-size-mb`，总容量自动锁定为 **只读**，不允许使用 `--total-mem` 或 `ddr --set` 覆盖。
  - 若当前镜像无硬件 DDR 读取接口，默认以已保存的 `OS MEM + CMM` 作为总量；如需按实际物理内存重新划分，请先核实板卡真实容量（32G / 64G / 128G），再通过 `ddr --set` 或 `--total-mem` 指定本次总量。
- **两种底层保存路径（工具自动识别）**：
  - **DDR 自适应模式**（存在可读 `/proc/device-tree/chosen/axera,cmm-pool`）：仅替换 U-Boot `bootargs` 中的 `mem=`，不修改驱动启动脚本，重启后由 U-Boot 重新生成 CMM 池。
  - **非自适应模式**（无上述设备树节点）：同步更新 `bootargs` 中的 `mem=` / `cmmpool=` 以及 `/soc/scripts/auto_load_all_drv.sh` 中 `ax_sys.ko` 的 `cmmpool=`，并自动校验 `adaptive` 内存块对齐以及不与设备树 `reserved-memory` 重叠。
- **自动备份与回滚位置**：
  - 每次写入前，工具会自动将原配置备份至 `/var/backups/ax-config/bootargs.bak` 与 `/var/backups/ax-config/auto_load_all_drv.sh.bak`（仅在变更时写入，重复写入会覆盖上一次备份）。
- **重启后验证生效**：
  - 未重启前，`--show` 中的 `Running CMM` 仍反映本次启动时的旧值；**必须重启开发板**后新划分才生效，重启后再次运行 `sudo ax-config performance memory-split --show` 或 `cat /proc/ax_proc/mem_cmm_info` 确认。

```{warning}
`AX8860P` 不内置默认的 `/etc/fw_env.config`。如执行时提示无法读取 U-Boot 环境变量，请先确认板端 `/etc/fw_env.config` 配置正确后再调整内存划分。
```

## 5. 卸载 AX Config

卸载工具不会改动板端已保存的内存划分配置：

```bash
# Debian / Ubuntu
sudo apt remove ax-config

# Buildroot（以 root 身份执行）
rm -f /usr/sbin/ax-config /usr/share/bash-completion/completions/ax-config
rm -rf /usr/share/ax-config /usr/share/doc/ax-config
```
