# 均质各向同性材料 · 弹性模量全能互算器
**Elastic Modulus Converter for Homogeneous Isotropic Materials**

[![Live Demo](https://shields.io)](https://github.io)
[![License: MIT](https://shields.io)](https://opensource.org)
[![Zero Dependencies](https://shields.io)](https://github.com)

一个轻量级、纯前端的在线力学计算工具。只需输入任意 **2 个** 已知的弹性常数，即可实时自动推算出均质各向同性材料的其余 **4 个** 弹性常数。

👉 **[点击这里直接在线使用 (Live Demo)](https://github.io)**

[中文](#功能特性) | [English](#features)

---

## ✨ 功能特性

* **全组合覆盖（15 种）**：支持 6 大常用弹性常数之间的全部 $\binom{6}{2} = 15$ 种两两已知组合，不仅包含经典的 10 组线性换算公式，还完整支持 `(K, M)`、`(λ, M)`、`(M, ν)` 以及涉及二次方程求解的 `(E, λ)` 和 `(E, M)` 组合。
* **智能双解提示**：针对 `(E, λ)` 和 `(E, M)` 等非线性二次方程组合，自动识别并展示数学上的第二组可行解。
* **物理约束实时校验**：自动检测泊松比常规稳定区间 $\nu \in (-1, 0.5)$ 及各模量正定性约束，在数值超出常规物理范围或落入奇异点（如不可压缩材料 $\nu = 0.5$）时给出清晰警告。
* **交互锁定与实时更新**：输入任意两个参数后自动锁定已知项并高亮显示计算结果；修改任一已知值可实时刷新其余参数。
* **中英双语切换**：内置一键切换简体中文 / English 界面，自动记忆语言偏好。
* **一键示例与零依赖**：内置典型钢材（$E = 200\text{ GPa}, \nu = 0.3$）测试示例，纯原生 HTML/CSS/JS 实现，无需任何构建工具或后端依赖。

## 📐 支持的弹性常数

| 符号 | 中文名称 | English Name | 量纲 / 单位说明 |
| :--- | :--- | :--- | :--- |
| **$K$** | 体积模量 | Bulk Modulus | 压力单位（如 GPa, MPa） |
| **$E$** | 杨氏模量 | Young's Modulus | 压力单位（如 GPa, MPa） |
| **$\lambda$** | 拉梅第一常数 | Lamé Constant | 压力单位（如 GPa, MPa） |
| **$G$** | 剪切模量 | Shear Modulus | 压力单位（如 GPa, MPa） |
| **$\nu$** | 泊松比 | Poisson's Ratio | 无量纲（Dimensionless） |
| **$M$** | P波模量（纵波模量） | P-Wave Modulus | 压力单位（如 GPa, MPa） |

> **使用提示**：计算时请确保所有输入的模量（$K, E, \lambda, G, M$）使用统一的压力单位（例如全部使用 `GPa` 或全部使用 `MPa`），输出结果将保持相同单位。

## 🚀 快速开始

### 在线访问
直接访问部署页面：
> `https://github.io`

### 本地运行
1. 克隆仓库到本地：
   ```bash
   git clone https://github.com
   ```
2. 直接双击打开 `index.html` 即可在任意现代浏览器中使用。

---

## Features

A lightweight, zero-dependency web calculator for continuum mechanics and materials science. Enter any **2** known elastic constants of a homogeneous isotropic material to automatically calculate the remaining **4**.

* **All 15 Pair Combinations**: Supports all $\binom{6}{2} = 15$ combinations among $K, E, \lambda, G, \nu,$ and $M$, including classical linear formulas as well as `(K, M)`, `(λ, M)`, `(M, ν)`, and quadratic pairs `(E, λ)` and `(E, M)`.
* **Secondary Root Detection**: Automatically displays the alternative mathematical root when solving quadratic parameter pairs.
* **Physical Constraint Checks**: Validates conventional stability bounds ($\nu \in (-1, 0.5)$ and positive moduli) and alerts on singular points (e.g., incompressible limit $\nu = 0.5$).
* **Bilingual UI**: Seamless switching between Simplified Chinese and English with local storage persistence.
* **Built-in Demo**: One-click preset for structural steel ($E = 200, \nu = 0.3$).

## 📄 License

This project is licensed under the [MIT License](https://opensource.org).
