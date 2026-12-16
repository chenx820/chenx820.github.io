---
area: dots
title: 半导体量子比特中的电荷噪声
excerpt: 在帝国理工学院，我研究了硅量子点中的低频电荷噪声。我主导了 Gate Manager 项目，负责从软件设计、开发到实验应用的全过程。我还通过模拟电流信号，检验了从实验数据中提取噪声谱的方法。

iframe: /research/chargenoies_viva_20250618.pdf

info:
  abstract: 在帝国理工学院，我研究了硅量子点中的低频电荷噪声。我主导了 Gate Manager 项目，负责从软件设计、开发到实验应用的全过程。我还通过模拟电流信号，检验了从实验数据中提取噪声谱的方法。
  collaborators: [帝国理工学院]
---

## Gate Manager

为了测量线性排列的硅量子点在低温下的输运特性，我设计并开发了 Python 工具 [Gate Manager](https://github.com/chenx820/gate-manager)。我用它自动执行一维和二维栅压扫描，并记录每次测量的电流和实验参数。

在四个栅极下，我都观察到了稳定的量子点，相邻库仑峰的电压间距为 26 至 28 mV。

## Charge Noise Simulation

为了检验从电流信号中提取噪声谱的方法，我在 [Charge Noise Simulation](https://github.com/chenx820/charge-noise-simulation) 中生成了含有已知 1/f 噪声的模拟电流信号，分别用快速傅里叶变换和 Welch 法估计功率谱密度，比较两种方法得到的频谱。

## 实验结果

四个量子点的实测低频噪声谱都近似呈 1/f 分布。其中，栅极 b_P4 下的量子点呈现出最清晰的库仑菱形，测得的噪声也最低。

[阅读硕士论文](/research/chen_master_thesis_20250618.pdf) · [查看答辩幻灯片](/research/chargenoies_viva_20250618.pdf)
