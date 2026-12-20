/* Paper numbers shown on the site.
   Edit this file when the revision is final. Every figure on the page reads from here
   (curves come from figs.js, generated from paper data CSVs). */
window.PAPER = {
  title: "Offline LLM-Designed Rainbow Beamforming for Wideband LEO Satellite Uplinks",
  author: "Jalal Jalali",
  affiliation: "JuliaSpace LLC, Chicago, IL, USA",
  status: "IEEE Wireless Communications Letters, 2026: in revision after one round of review",

  // headline figures
  headline: [
    { v: "1.7\u00d7", l: "the beam-hopping uplink throughput, LLM-designed rules at 2.4 Gb/s load, K = 120 users, a map in every slot" },
    { v: "4", l: "parameters describe every full-gain beam of a joint phase\u2013time array" },
    { v: "\u2264 9.4 ns", l: "true-time-delay range that any line between users of the service area needs" },
    { v: "0", l: "LLM calls on board. The rules are frozen Python code" }
  ],

  // simulation setup
  setup: [
    ["Altitude", "550 km"], ["Carrier", "14 GHz"], ["Bandwidth", "1.4 GHz"],
    ["Subcarrier groups", "M = 256"], ["Array", "16 \u00d7 16 JPTA"], ["User power", "23 dBm"],
    ["Slot", "10 ms"], ["Users", "K = 120, 70% in six hotspots"], ["Satellite speed", "7.59 km/s"], ["Terminal gain", "33 dBi"], ["System noise", "500 K"], ["Rician factor", "10 dB"]
  ],

  // Table I, backlog in Mb at 1.4 Gb/s (lower is better). [round, idea, train, test, kind]
  // kind: llm | ref | conv | fresh
  loop: [
    ["0", "LLM, round 0: lines joining backlog clusters", 154, 301, "llm"],
    ["4", "LLM rules, round 4: lines + 48-user map (frozen)", 47, 153, "llm"],
    ["ref.", "Tuned optimizer, 96-user map (tuned later)", 51, 150, "ref"],
    ["5", "LLM prediction, round 5: map every 8 slots", 103, 477, "llm"],
    ["ref.", "Backlog map, every 8 slots", 104, 492, "ref"],
    ["conv.", "Tuned look-ahead, horizon chosen from 21 settings", 91, 475, "conv"],
    ["conv.", "Tuned look-ahead + the per-user cap", 77, 358, "conv"]
  ],
  // Earlier rounds of the design loop (v1 Table I), for the round stepper
  rounds: [
    { r: "0", idea: "Lines joining backlog-cluster pairs", prog: "A", train: 154, test: 301 },
    { r: "1", idea: "Covered backlog per unit line length", prog: "D", train: 157, test: 271 },
    { r: "2", idea: "Cluster targets, JPTA synthesis (maps allowed)", prog: "F", train: 93, test: 242 },
    { r: "3", idea: "Coarse cluster map + fine user map (exact allocator)", prog: "G", train: 69, test: 189 },
    { r: "4", idea: "Lines R1\u2013R4 + 48-user map. Frozen", prog: "I", train: 47, test: 153 },
    { r: "5", idea: "Predicted demand, map every 8 slots", prog: "L", train: 103, test: 477, sep: true },
    { r: "5b", idea: "L + event trigger", prog: "K", train: 112, test: 480 }
  ],
  // Fresh instances given only the briefs. [round, who, trainLo, trainHi, testLo, testHi]
  // null = not final yet
  fresh: [
    ["0", "Same LLM, best of each", 120, 126, 252, 257],
    ["0", "Two smaller LLMs", 216, 551, 338, 726],
    ["5", "Same LLM, rule pick", 102, 128, 367, 489],
    ["5", "Two smaller LLMs", 79, 103, 406, 500]
  ],
  // Fig. 4: delay change vs. JPTA-MW8 [%], [mean, 95% CI half-width] at 1.0, 1.2, 1.4 Gb/s
  fig4: {
    loads: ["1.0", "1.2", "1.4"], seeds: [10, 10, 7], range: [-50, 10],
    schemes: [
      { n: "Forecast map", v: [[-7.1, 11.6], [-11.3, 11.2], [-5.4, 9.3]] },
      { n: "LLM prediction + trigger", v: [[-10.2, 12.9], [-11.3, 12.8], [-2.6, 11.7]] },
      { n: "LLM prediction", hl: true, v: [[-12.6, 12.2], [-17.4, 11.5], [-10.1, 11.2]] },
      { n: "Fresh-LLM capped map", v: [[-14.2, 12.9], [-15.4, 12.6], [-6.7, 15.4]] },
      { n: "Tuned look-ahead", v: [[-25.5, 10.0], [-22.3, 11.5], [-16.2, 10.9]] },
      { n: "Tuned look-ahead + cap", v: [[-22.3, 14.8], [-29.7, 13.6], [-25.8, 8.7]] }
    ]
  },
  // Fig. 4b: delay change vs. JPTA-MW_D [%] over the map latency D, 1.2 Gb/s. [D, mean, 95% half-width]
  fig4b: {
    series: [
      { n: "LLM prediction, h = D", c: "#ff6a3d", w: 3.2, v: [[1, 11.24, 5.76], [2, 12.43, 7.66], [4, 6.26, 10.25], [8, -17.42, 11.49], [16, -28.42, 12.85], [32, -30.12, 12.98]] },
      { n: "Tuned look-ahead, h = 4", c: "#5cc8ff", w: 2, v: [[1, 31.08], [2, 24.73], [4, 6.26], [8, -22.28], [16, -31.03], [32, -27.1]] },
      { n: "Look-ahead, h = D/2", c: "#3be3a0", w: 2, d: "6 4", v: [[1, 5.86], [2, 5.27], [4, -1.87], [8, -22.28], [16, -33.23], [32, -37.9]] },
      { n: "Forecast map", c: "#c58cff", w: 1.8, d: "2 4", v: [[1, 4.38], [2, 7.63], [4, 7.78], [8, -11.34], [16, -23.86], [32, -23.57]] }
    ]
  },
  hardware: [
    { v: "\u2264 3%", l: "loss of lines and range-limited maps with a 16-ns TTD range, 50-ps steps, 4-bit phases and 1-dB loss" },
    { v: "\u221278%", l: "throughput of the static line at a 4-ns TTD range, because it wraps around the edges of the direction map. Adaptive lines and maps keep theirs down to the 9.4-ns bound" },
    { v: "\u2264 2.4%", l: "loss from a residual Doppler offset with a standard deviation of 5% of the subcarrier spacing" }
  ],
  bibtex:
"@misc{jalali2026rainbowsat,\n  author       = {Jalal Jalali},\n  title        = {Offline {LLM}-Designed Rainbow Beamforming for Wideband {LEO} Satellite Uplinks},\n  howpublished = {\\url{https://rainbowsat.github.io}},\n  note         = {Interactive website. Paper in revision with IEEE Wireless Communications Letters},\n  year         = {2026}\n}"
};
