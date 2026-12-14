---
area: atoms
title: Quantum compilation with neutral atoms
excerpt: In recent years, quantum computing has made significant progress in both hardware and software. However, executing quantum algorithms efficiently on physical systems still requires a crucial compilation step to translate logical quantum circuits into hardware-executable instructions — a field that remains in its early stages.

iframe: /research/zap_tqe_2026.pdf

info:
  abstract: In recent years, quantum computing has made significant progress in both hardware and software. However, executing quantum algorithms efficiently on physical systems still requires a crucial compilation step to translate logical quantum circuits into hardware-executable instructions — a field that remains in its early stages.
  collaborators: [Beijing Academy of Quantum Information Sciences]
---

## Zoned atom arrays

ZAP divides an atom array into storage and entanglement zones. Idle qubits can stay in storage. For a two-qubit gate, the compiler chooses where the participating atoms will meet in the entanglement zone.

## Compilation workflow

The compiler schedules gates according to their dependencies, then looks ahead to upcoming gates when choosing atom positions. The router checks for conflicts between paths to find moves that can run in parallel. Keeping an atom in place for a later gate can save a round trip to storage.

[See the routing example in Figure 4 of ZAP](/research/zap_tqe_2026.pdf#page=9)
