---
area: dots
title: Charge noise in semiconductor qubits
excerpt: Semiconductor qubits are a promising candidate for quantum computing, owing to their compatibility with existing semiconductor fabrication techniques, long coherence times, and scalability for large-scale integration. However, building a robust quantum computer with semiconductor spin qubits faces significant challenges, the most pressing being noise—particularly charge noise. To address this critical issue, it is essential to first study and understand the underlying mechanisms of charge noise.

iframe: /research/chargenoies_viva_20250618.pdf

info:
  abstract: Semiconductor qubits are a promising candidate for quantum computing, owing to their compatibility with existing semiconductor fabrication techniques, long coherence times, and scalability for large-scale integration. However, building a robust quantum computer with semiconductor spin qubits faces significant challenges, the most pressing being noise—particularly charge noise. Charge noise accelerates decoherence, leading to quantum state dephasing caused by external disturbances, which undermines the stability and reliability of qubit operations. To address this critical issue, it is essential to first study and understand the underlying mechanisms of charge noise.
  collaborators: [Imperial College London]
---

## Charge transport through quantum dots

I studied a linear array of silicon quantum dots at cryogenic temperatures. I used Python to automate voltage sweeps and current measurements. Four gates supported stable quantum dots with Coulomb peaks spaced 26 to 28 mV apart.

## Charge noise

I converted current traces into frequency spectra to compare noise across the device. All four locations showed low-frequency noise with a power law close to 1/f. The dot under gate b_P4 had the clearest Coulomb diamonds and the lowest measured noise.

[Read the master’s thesis](/research/chen_master_thesis_20250618.pdf) · [View the viva slides](/research/chargenoies_viva_20250618.pdf)
