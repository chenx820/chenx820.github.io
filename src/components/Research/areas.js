export const gateManager = {
  id: "gate",
  title: "Gate Manager",
  repository: "chenx820/gate-manager",
};

export const dotProjects = [
  gateManager,
  {
    id: "noise",
    repository: "chenx820/charge-noise-simulation",
  },
];

export const areas = [
  { id: "atoms", imageSource: "/research/zap_tqe_2026.pdf#page=3" },
  {
    id: "dots",
    imageSource: "/research/chargenoies_viva_20250618.pdf#page=2",
    resources: [
      ["thesis", "/research/chen_master_thesis_20250618.pdf"],
      ["viva", "/research/chargenoies_viva_20250618.pdf"],
    ],
  },
  {
    id: "ions",
    imageSource: "/research/baidu_calibration_20230831.pdf#page=18",
    resources: [["slides", "/research/baidu_calibration_20230831.pdf"]],
  },
];
