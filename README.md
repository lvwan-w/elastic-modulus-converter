# Elastic Modulus Converter for Homogeneous Isotropic Materials
# 均质各向同性材料 · 弹性模量全能互算器

[English](#english) | [中文](#中文)

A lightweight, zero-dependency, pure frontend online calculator for continuum mechanics and materials science.  
一个轻量级、零依赖、纯前端的在线力学计算工具。

Enter any **2** known elastic constants of a homogeneous isotropic material, and the tool will instantly compute the remaining **4**.  
只需输入任意 **2 个** 已知的弹性常数，即可实时自动推算出均质各向同性材料的其余 **4 个** 弹性常数。

**[Live Demo](https://lvwan-w.github.io/elastic-modulus-converter/)** · [GitHub Repository](https://github.com/lvwan-w/elastic-modulus-converter)

---

<a id="english"></a>
## English

### Features

- **All 15 Combinations**: Supports every pair among the 6 common elastic constants (*K*, *E*, *λ*, *G*, *ν*, *M*), i.e. *C(6, 2) = 15* combinations. Covers the classic 10 linear formulas as well as *(K, M)*, *(λ, M)*, *(M, ν)*, and the quadratic cases *(E, λ)* and *(E, M)*.
- **Secondary Root Detection**: Automatically detects and displays the alternative mathematical root for nonlinear (quadratic) pairs such as *(E, λ)* and *(E, M)*.
- **Physical Constraint Validation**: Real-time checks for the conventional stability range of Poisson’s ratio *ν \in (-1, 0.5)* and positive-definiteness of the moduli. Clear warnings are shown when values fall outside typical physical ranges or hit singular points (e.g. the incompressible limit *ν = 0.5*).
- **Interactive Locking & Live Updates**: After two parameters are entered, they are locked and highlighted; changing either known value immediately refreshes all results.
- **Bilingual UI**: One-click switch between Simplified Chinese and English. Language preference is remembered via local storage.
- **Built-in Demo & Zero Dependencies**: One-click preset for typical structural steel (*E = 200GPa*, *ν = 0.3*). Implemented with pure native HTML / CSS / JavaScript — no build tools or backend required.

### Supported Elastic Constants

| Symbol | Chinese Name | English Name | Unit / Dimension |
|--------|--------------|--------------|------------------|
| ***K*** | 体积模量 | Bulk Modulus | Pressure (e.g. GPa, MPa) |
| ***E*** | 杨氏模量 | Young's Modulus | Pressure (e.g. GPa, MPa) |
| ***λ*** | 拉梅第一常数 | Lamé’s First Parameter | Pressure (e.g. GPa, MPa) |
| ***G*** | 剪切模量 | Shear Modulus | Pressure (e.g. GPa, MPa) |
| ***ν*** | 泊松比 | Poisson’s Ratio | Dimensionless |
| ***M*** | P波模量（纵波模量） | P-Wave Modulus | Pressure (e.g. GPa, MPa) |

> **Usage Tip**: Keep all modulus inputs (*K*, *E*, *λ*, *G*, *M*) in the **same pressure unit** (all GPa or all MPa). The calculated results will use the same unit.

### Quick Start

#### Online

Open the live page (GitHub Pages):

```
https://lvwan-w.github.io/elastic-modulus-converter/
```

*(If the Pages site is not yet enabled, follow the local instructions below.)*

#### Local

1. Clone the repository:

```bash
git clone https://github.com/lvwan-w/elastic-modulus-converter.git
cd elastic-modulus-converter
```

2. Open `index.html` directly in any modern browser (double-click or drag into the browser window).

No installation or build step is required.

### License

This project is licensed under the [MIT License](https://opensource.org/licenses/MIT).

---

<a id="中文"></a>
## 中文

### ✨ 功能特性

- **全组合覆盖（15 种）**：支持 6 大常用弹性常数之间的全部 *C(6, 2) = 15* 种两两已知组合。不仅包含经典的 10 组线性换算公式，还完整支持 *(K, M)*、*(λ, M)*、*(M, ν)* 以及涉及二次方程求解的 *(E, λ)* 和 *(E, M)* 组合。
- **智能双解提示**：针对 *(E, λ)* 和 *(E, M)* 等非线性二次方程组合，自动识别并展示数学上的第二组可行解。
- **物理约束实时校验**：自动检测泊松比常规稳定区间 *ν ∈ (-1, 0.5)* 及各模量正定性约束。当数值超出常规物理范围或落入奇异点（如不可压缩材料 *ν = 0.5*）时给出清晰警告。
- **交互锁定与实时更新**：输入任意两个参数后自动锁定已知项并高亮显示计算结果；修改任一已知值可实时刷新其余参数。
- **中英双语切换**：内置一键切换简体中文 / English 界面，自动记忆语言偏好。
- **一键示例与零依赖**：内置典型钢材（*E = 200GPa*, *ν = 0.3*）测试示例。纯原生 HTML/CSS/JS 实现，无需任何构建工具或后端依赖。

### 📐 支持的弹性常数

| 符号 | 中文名称 | English Name | 量纲 / 单位说明 |
|------|----------|--------------|-----------------|
| ***K*** | 体积模量 | Bulk Modulus | 压力单位（如 GPa, MPa） |
| ***E*** | 杨氏模量 | Young's Modulus | 压力单位（如 GPa, MPa） |
| ***λ*** | 拉梅第一常数 | Lamé’s First Parameter | 压力单位（如 GPa, MPa） |
| ***G*** | 剪切模量 | Shear Modulus | 压力单位（如 GPa, MPa） |
| ***ν*** | 泊松比 | Poisson’s Ratio | 无量纲（Dimensionless） |
| ***M*** | P波模量（纵波模量） | P-Wave Modulus | 压力单位（如 GPa, MPa） |

> **使用提示**：计算时请确保所有输入的模量（*K*、*E*、*λ*、*G*、*M*）使用**统一的压力单位**（例如全部使用 GPa 或全部使用 MPa），输出结果将保持相同单位。

### 🚀 快速开始

#### 在线访问

直接访问部署页面（GitHub Pages）：

```
https://lvwan-w.github.io/elastic-modulus-converter/
```

*(若尚未开启 GitHub Pages，请按下方本地方式运行。)*

#### 本地运行

1. 克隆仓库到本地：

```bash
git clone https://github.com/lvwan-w/elastic-modulus-converter.git
cd elastic-modulus-converter
```

2. 直接双击打开 `index.html` 即可在任意现代浏览器中使用。

无需安装任何依赖或执行构建步骤。

### 📄 许可证

本项目采用 [MIT License](https://opensource.org/licenses/MIT) 开源协议。
