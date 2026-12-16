---
area: dots
title: Charge noise in semiconductor qubits
excerpt: At Imperial College London, I studied low-frequency charge noise in silicon quantum dots. I led the Gate Manager project from software design and implementation through its use in the lab. I also tested our spectral analysis methods on simulated current traces with a known noise spectrum.

iframe: /research/chargenoies_viva_20250618.pdf

info:
  abstract: At Imperial College London, I studied low-frequency charge noise in silicon quantum dots. I led the Gate Manager project from software design and implementation through its use in the lab. I also tested our spectral analysis methods on simulated current traces with a known noise spectrum.
  collaborators: [Imperial College London]
---

## Gate Manager

I designed and built [Gate Manager](https://github.com/chenx820/gate-manager), a Python package for measuring transport through a linear array of silicon quantum dots at cryogenic temperatures. I used it to automate one- and two-dimensional gate-voltage sweeps and record the current and experimental settings.

I found stable quantum dots under four gates, with adjacent Coulomb peaks spaced 26 to 28 mV apart.

## Charge Noise Simulation

How well could I recover a known noise spectrum from a current trace? In [Charge Noise Simulation](https://github.com/chenx820/charge-noise-simulation), I generated synthetic current traces with 1/f noise and compared power spectral density estimates from a fast Fourier transform and Welch’s method.

## Experimental results

The measured low-frequency noise spectra followed an approximate 1/f dependence at all four dots. The dot under gate b_P4 showed the clearest Coulomb diamonds and the lowest measured noise.

[Read the master’s thesis](/research/chen_master_thesis_20250618.pdf) · [View the viva slides](/research/chargenoies_viva_20250618.pdf)
