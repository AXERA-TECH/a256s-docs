# a256s-docs

[**在线文档（Read the Docs）**](https://a256s.readthedocs.io/)

## 1. 项目简介

**a256s-docs** 是爱芯元智 **A256S AI 核心板**（基于 AX8860P）的在线技术文档仓库，参考 [awesome-docs](https://github.com/AXERA-TECH/awesome-docs) 的 Sphinx + MyST + `sphinx-book-theme` 架构构建，完整收录《A256S 快速上手文档 V1.2》与《A256S 产品规格书 V1.1》的开箱烧录、外设使用、产品概述、系统框图、接口说明、644 针 LPCAMM2 引脚定义、电源与散热及机械尺寸等核心资料。

## 2. 本地编译与预览

### 2.1 安装依赖

```bash
pip install -r requirements.txt
```

### 2.2 编译中文文档

```bash
make clean
make html
```

编译完成后，浏览器打开 `build/html/index.html` 即可查阅。

### 2.3 本地启动静态服务预览

```bash
make serve
```

默认访问地址：`http://localhost:8200/`（可通过 `make serve PORT=9000` 指定端口）。

### 2.4 编译英文文档（预留多语言支持）

```bash
make intl
# 翻译 locale/en/LC_MESSAGES/*.po 中的 msgstr
make html-en
```

## 3. Read the Docs 发布说明

本项目已按 Read the Docs v2 规范配置 `.readthedocs.yaml`，部署到 `https://a256s.readthedocs.io/` 的步骤如下：

1. 将本目录推送到 GitHub 仓库（如 `https://github.com/AXERA-TECH/a256s-docs`，公开仓库用于 Read the Docs Community）。
2. 登录 [Read the Docs](https://app.readthedocs.org/)，点击 **Add project**（或 **Import a Project**）导入该 GitHub 仓库。
3. 将项目名称 / Slug 设为 **`a256s`**，主分支设为仓库默认分支（如 `main`），语言选择 **Simplified Chinese (zh-cn)**。
4. 触发首次构建后，即可通过 `https://a256s.readthedocs.io/` 访问在线文档；如需修改页面右上角 GitHub 仓库跳转链接，同步更新 `source/conf.py` 中的 `repository_url` 与 `repository_branch`。
