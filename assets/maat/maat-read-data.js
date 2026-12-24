/* Which recording Ma'at reads for each section. clip = assets/maat/audio/<clip>.mp3
   hash = fingerprint of the words on the home page when the reading was recorded; if a section changes, its shorter fallback clip plays instead. */
window.MAAT_READ = {
 "v": "20261224a",
 "home": [
  {
   "clip": "home-hero",
   "sel": ".hero",
   "label": "Welcome section",
   "hash": "r58qb4"
  },
  {
   "clip": "home-demos",
   "sel": "#demos",
   "label": "Short demos",
   "fallback": "sec-demos",
   "hash": "xf176d"
  },
  {
   "clip": "home-control-hub",
   "sel": "#control-hub",
   "label": "DIH Control Hub",
   "fallback": "sec-control-hub",
   "hash": "h98kmv"
  },
  {
   "clip": "home-ai-bridge",
   "sel": "#ai-bridge",
   "label": "DIH AI Bridge",
   "fallback": "sec-ai-bridge",
   "hash": "u8imx1"
  },
  {
   "clip": "home-plugins",
   "sel": "#plugins",
   "label": "Core Bundle plugins",
   "fallback": "sec-plugins",
   "hash": "9r4m9h"
  },
  {
   "clip": "home-bundles",
   "sel": "#bundles",
   "label": "Bundles",
   "fallback": "sec-bundles",
   "hash": "1mgfvvs"
  },
  {
   "clip": "home-pricing",
   "sel": "#pricing",
   "label": "Pricing",
   "fallback": "sec-pricing",
   "hash": "bddkfa"
  },
  {
   "clip": "home-families",
   "sel": ".canon-map",
   "label": "The 13 families",
   "fallback": "sec-families",
   "hash": "onkljf"
  },
  {
   "clip": "home-workflows",
   "sel": "#demo-downloads",
   "label": "Focused workflows",
   "fallback": "sec-demos",
   "hash": "syf653"
  },
  {
   "clip": "home-strips",
   "sel": "#channel-strips",
   "label": "Channel strips",
   "fallback": "sec-channel-strips",
   "hash": "19otaoq"
  },
  {
   "clip": "home-manuals",
   "sel": "#manuals",
   "label": "Visual manuals",
   "fallback": "sec-manuals",
   "hash": "10yofta"
  },
  {
   "clip": "home-delivery",
   "sel": "#delivery",
   "label": "Downloads and documents",
   "fallback": "sec-delivery",
   "hash": "qt42lq"
  },
  {
   "clip": "home-support",
   "sel": "#support",
   "label": "About DIHWorld",
   "fallback": "sec-support",
   "hash": "kmf2ja"
  },
  {
   "clip": "home-contact",
   "sel": "#contact",
   "label": "Contact",
   "fallback": "sec-contact",
   "hash": "t80l3x"
  }
 ],
 "manuals": [
  {
   "clip": "man-hero",
   "sel": ".hero",
   "label": "The Complete 42"
  },
  {
   "clip": "man-documents",
   "sel": "#documents",
   "label": "Document library"
  },
  {
   "clip": "man-sheets",
   "sel": "#cheat-sheets",
   "label": "Cheat sheets"
  },
  {
   "clip": "library",
   "sel": "#manual-library",
   "label": "Plug-in manual",
   "library": 1
  }
 ],
 "dj-routing": [
  {
   "clip": "djg-hero",
   "sel": "#djg-hero",
   "label": "D J FX Send Routing"
  },
  {
   "clip": "djg-flow",
   "sel": "#djg-flow",
   "label": "Reference signal flow"
  },
  {
   "clip": "djg-logic",
   "sel": "#djg-logic",
   "label": "Logic Pro wiring"
  },
  {
   "clip": "djg-first",
   "sel": "#djg-first",
   "label": "Best first returns"
  },
  {
   "clip": "djg-cats",
   "sel": "#djg-cats",
   "label": "Preset categories"
  },
  {
   "clip": "djg-rules",
   "sel": "#djg-rules",
   "label": "DJ rules"
  },
  {
   "clip": "djg-gate",
   "sel": "#djg-gate",
   "label": "Verification gate"
  },
  {
   "clip": "djg-start",
   "sel": "#djg-start",
   "label": "Starter workflows"
  },
  {
   "clip": "djg-stems",
   "sel": "#djg-stems",
   "label": "Inserts and stems"
  }
 ],
 "sheet-hybrid-chain-library": [
  {
   "clip": "s-hybrid-chain-library-intro",
   "sel": "#intro",
   "label": "Hybrid Chain Library"
  },
  {
   "clip": "s-hybrid-chain-library-law",
   "sel": "#law",
   "label": "Operating law"
  },
  {
   "clip": "s-hybrid-chain-library-v01",
   "sel": "#v01",
   "label": "V-01 Present Lead / Controlled Intimacy"
  },
  {
   "clip": "s-hybrid-chain-library-v02",
   "sel": "#v02",
   "label": "V-02 Rap Front / Dry Authority"
  },
  {
   "clip": "s-hybrid-chain-library-v03",
   "sel": "#v03",
   "label": "V-03 Halo 2 / Wide Vocal Atmosphere"
  },
  {
   "clip": "s-hybrid-chain-library-d01",
   "sel": "#d01",
   "label": "D-01 Modern Programmed Kit / Punch With a Stable Bus"
  },
  {
   "clip": "s-hybrid-chain-library-d02",
   "sel": "#d02",
   "label": "D-02 Parallel Drum Impact / Transient Body Split"
  },
  {
   "clip": "s-hybrid-chain-library-d03",
   "sel": "#d03",
   "label": "D-03 Drum Atmosphere That Gets Out of the Way"
  },
  {
   "clip": "s-hybrid-chain-library-b01",
   "sel": "#b01",
   "label": "B-01 808 Translation / Kick-Pocket Low End"
  },
  {
   "clip": "s-hybrid-chain-library-b02",
   "sel": "#b02",
   "label": "B-02 Live Bass / Warm Stability"
  },
  {
   "clip": "s-hybrid-chain-library-b03",
   "sel": "#b03",
   "label": "B-03 Wide Bass Color / Protected Mono Foundation"
  },
  {
   "clip": "s-hybrid-chain-library-i01",
   "sel": "#i01",
   "label": "I-01 Music-Bed Pocket / Vocal-Aware Instruments"
  },
  {
   "clip": "s-hybrid-chain-library-i02",
   "sel": "#i02",
   "label": "I-02 Pad Breathing / Cinematic Support"
  },
  {
   "clip": "s-hybrid-chain-library-i03",
   "sel": "#i03",
   "label": "I-03 Articulate Guitar or Piano / Focused Color"
  },
  {
   "clip": "s-hybrid-chain-library-i04",
   "sel": "#i04",
   "label": "I-04 Creative Synth Hook / Movement With a Clean Anchor"
  },
  {
   "clip": "s-hybrid-chain-library-map",
   "sel": "#map",
   "label": "Fast decision map"
  },
  {
   "clip": "s-hybrid-chain-library-save",
   "sel": "#save",
   "label": "Before saving a chain"
  }
 ],
 "sheet-short-demo-slate": [
  {
   "clip": "s-short-demo-slate-intro",
   "sel": "#intro",
   "label": "Short Demo Slate"
  },
  {
   "clip": "s-short-demo-slate-core",
   "sel": "#core",
   "label": "Core Bundle Proof"
  },
  {
   "clip": "s-short-demo-slate-lead",
   "sel": "#lead",
   "label": "Lead Vocal Source Chain"
  },
  {
   "clip": "s-short-demo-slate-bgv",
   "sel": "#bgv",
   "label": "Background Vocal Width and Location"
  },
  {
   "clip": "s-short-demo-slate-drum",
   "sel": "#drum",
   "label": "Drum Force Without Collapse"
  },
  {
   "clip": "s-short-demo-slate-bass",
   "sel": "#bass",
   "label": "Bass Foundation That Translates"
  },
  {
   "clip": "s-short-demo-slate-color",
   "sel": "#color",
   "label": "Color, Amp, and Tape"
  },
  {
   "clip": "s-short-demo-slate-space",
   "sel": "#space",
   "label": "Spatial Architecture and Living Tail"
  },
  {
   "clip": "s-short-demo-slate-width",
   "sel": "#width",
   "label": "Width, Depth, and Motion Bus"
  },
  {
   "clip": "s-short-demo-slate-tone",
   "sel": "#tone",
   "label": "Field Tone Balance"
  },
  {
   "clip": "s-short-demo-slate-harm",
   "sel": "#harm",
   "label": "Harmonic Motion"
  },
  {
   "clip": "s-short-demo-slate-lab",
   "sel": "#lab",
   "label": "Creative Lab Transformation"
  },
  {
   "clip": "s-short-demo-slate-clean",
   "sel": "#clean",
   "label": "Clean Master Path"
  },
  {
   "clip": "s-short-demo-slate-loud",
   "sel": "#loud",
   "label": "Loud Master Path"
  },
  {
   "clip": "s-short-demo-slate-observe",
   "sel": "#observe",
   "label": "Observation and Decision-Making"
  }
 ],
 "sheet-dj-fx-send-pack": [
  {
   "clip": "s-dj-fx-send-pack-intro",
   "sel": "#intro",
   "label": "DJ FX Send Pack"
  },
  {
   "clip": "s-dj-fx-send-pack-need",
   "sel": "#need",
   "label": "What you need"
  },
  {
   "clip": "s-dj-fx-send-pack-route",
   "sel": "#route",
   "label": "Reference routing"
  },
  {
   "clip": "s-dj-fx-send-pack-logic",
   "sel": "#logic",
   "label": "Logic Pro setup"
  },
  {
   "clip": "s-dj-fx-send-pack-level",
   "sel": "#level",
   "label": "Level, latency, and tempo"
  },
  {
   "clip": "s-dj-fx-send-pack-roles",
   "sel": "#roles",
   "label": "Send-friendly return roles"
  },
  {
   "clip": "s-dj-fx-send-pack-starters",
   "sel": "#starters",
   "label": "DJ starter workflows"
  },
  {
   "clip": "s-dj-fx-send-pack-rules",
   "sel": "#rules",
   "label": "Technical rules"
  }
 ],
 "sheet-dj-return-presets": [
  {
   "clip": "s-dj-return-presets-intro",
   "sel": "#intro",
   "label": "DJ Return Presets"
  },
  {
   "clip": "s-dj-return-presets-throw",
   "sel": "#throw",
   "label": "Vocal Throw"
  },
  {
   "clip": "s-dj-return-presets-trans",
   "sel": "#trans",
   "label": "Transition Space"
  },
  {
   "clip": "s-dj-return-presets-wide",
   "sel": "#wide",
   "label": "Wide Break"
  },
  {
   "clip": "s-dj-return-presets-deep",
   "sel": "#deep",
   "label": "Deep Return"
  },
  {
   "clip": "s-dj-return-presets-safe",
   "sel": "#safe",
   "label": "Club Safe FX"
  },
  {
   "clip": "s-dj-return-presets-cut",
   "sel": "#cut",
   "label": "Dry/Wet Cut"
  }
 ],
 "sheet-dj-preset-catalog": [
  {
   "clip": "s-dj-preset-catalog-intro",
   "sel": "#intro",
   "label": "DJ Preset Catalog"
  },
  {
   "clip": "s-dj-preset-catalog-defaults",
   "sel": "#defaults",
   "label": "Routing defaults"
  },
  {
   "clip": "s-dj-preset-catalog-space",
   "sel": "#space",
   "label": "DJ Return / Space"
  },
  {
   "clip": "s-dj-preset-catalog-motion",
   "sel": "#motion",
   "label": "DJ Return / Motion"
  },
  {
   "clip": "s-dj-preset-catalog-keyed",
   "sel": "#keyed",
   "label": "DJ Return / Keyed Spectral"
  },
  {
   "clip": "s-dj-preset-catalog-prep",
   "sel": "#prep",
   "label": "DJ Prep / Insert or Stem"
  }
 ],
 "sheet-vocal-production-chains": [
  {
   "clip": "s-vocal-production-chains-intro",
   "sel": "#intro",
   "label": "Vocal Production Core"
  },
  {
   "clip": "s-vocal-production-chains-lead",
   "sel": "#lead",
   "label": "Modern Lead Vocal"
  },
  {
   "clip": "s-vocal-production-chains-double",
   "sel": "#double",
   "label": "Double and Ad-Lib Field"
  },
  {
   "clip": "s-vocal-production-chains-throw",
   "sel": "#throw",
   "label": "Ducking Throw Return"
  },
  {
   "clip": "s-before",
   "sel": "#before",
   "label": "Before you commit"
  }
 ],
 "sheet-producer-beat-chains": [
  {
   "clip": "s-producer-beat-chains-intro",
   "sel": "#intro",
   "label": "Producer Beat Core"
  },
  {
   "clip": "s-producer-beat-chains-beat",
   "sel": "#beat",
   "label": "Beat Foundation"
  },
  {
   "clip": "s-producer-beat-chains-punch",
   "sel": "#punch",
   "label": "Punch Without Crowding"
  },
  {
   "clip": "s-producer-beat-chains-print",
   "sel": "#print",
   "label": "Producer Print Check"
  },
  {
   "clip": "s-before",
   "sel": "#before",
   "label": "Before you commit"
  }
 ],
 "sheet-mix-master-chains": [
  {
   "clip": "s-mix-master-chains-intro",
   "sel": "#intro",
   "label": "Mix and Master Core"
  },
  {
   "clip": "s-mix-master-chains-mixbus",
   "sel": "#mixbus",
   "label": "Mix Bus Translation"
  },
  {
   "clip": "s-mix-master-chains-safety",
   "sel": "#safety",
   "label": "Master Revision Safety"
  },
  {
   "clip": "s-mix-master-chains-lowend",
   "sel": "#lowend",
   "label": "Low-End A/B"
  },
  {
   "clip": "s-mix-master-chains-mixab",
   "sel": "#mixab",
   "label": "Mix A/B"
  },
  {
   "clip": "s-before",
   "sel": "#before",
   "label": "Before you commit"
  }
 ],
 "sheet-dialogue-content-chains": [
  {
   "clip": "s-dialogue-content-chains-intro",
   "sel": "#intro",
   "label": "Dialogue and Content Core"
  },
  {
   "clip": "s-dialogue-content-chains-spoken",
   "sel": "#spoken",
   "label": "Spoken-Word Clarity"
  },
  {
   "clip": "s-dialogue-content-chains-bed",
   "sel": "#bed",
   "label": "Clean Music Bed Duck"
  },
  {
   "clip": "s-dialogue-content-chains-narrative",
   "sel": "#narrative",
   "label": "Controlled Narrative"
  },
  {
   "clip": "s-before",
   "sel": "#before",
   "label": "Before you commit"
  }
 ],
 "sheet-spatial-creative-chains": [
  {
   "clip": "s-spatial-creative-chains-intro",
   "sel": "#intro",
   "label": "Spatial and Creative Core"
  },
  {
   "clip": "s-spatial-creative-chains-wide",
   "sel": "#wide",
   "label": "Wide-but-Centered Lead"
  },
  {
   "clip": "s-spatial-creative-chains-motion",
   "sel": "#motion",
   "label": "Motion Return"
  },
  {
   "clip": "s-spatial-creative-chains-depth",
   "sel": "#depth",
   "label": "Depth Layers"
  },
  {
   "clip": "s-spatial-creative-chains-halo",
   "sel": "#halo",
   "label": "Halo Chamber"
  },
  {
   "clip": "s-before",
   "sel": "#before",
   "label": "Before you commit"
  }
 ],
 "sheet-core-chains": [
  {
   "clip": "s-core-chains-intro",
   "sel": "#intro",
   "label": "42 Core Chains"
  },
  {
   "clip": "s-core-chains-vocal",
   "sel": "#vocal",
   "label": "Vocal"
  },
  {
   "clip": "s-core-chains-dynamics",
   "sel": "#dynamics",
   "label": "Dynamics"
  },
  {
   "clip": "s-core-chains-low-end",
   "sel": "#low-end",
   "label": "Low End"
  },
  {
   "clip": "s-core-chains-harmonics",
   "sel": "#harmonics",
   "label": "Harmonics"
  },
  {
   "clip": "s-core-chains-drums",
   "sel": "#drums",
   "label": "Drums"
  },
  {
   "clip": "s-core-chains-color",
   "sel": "#color",
   "label": "Color"
  },
  {
   "clip": "s-core-chains-field",
   "sel": "#field",
   "label": "Field"
  },
  {
   "clip": "s-core-chains-dimension",
   "sel": "#dimension",
   "label": "Dimension"
  },
  {
   "clip": "s-core-chains-space",
   "sel": "#space",
   "label": "Space"
  },
  {
   "clip": "s-core-chains-creative",
   "sel": "#creative",
   "label": "Creative"
  },
  {
   "clip": "s-core-chains-mastering",
   "sel": "#mastering",
   "label": "Mastering"
  },
  {
   "clip": "s-core-chains-utility",
   "sel": "#utility",
   "label": "Utility"
  },
  {
   "clip": "s-core-chains-before",
   "sel": "#before",
   "label": "Before you load"
  }
 ],
 "chain-maps": [
  {
   "clip": "map-intro",
   "sel": ".map-intro",
   "label": "DIH Chain Maps"
  },
  {
   "clip": "map-producer",
   "sel": ".maps figure:nth-of-type(1)",
   "label": "Producer and beat map"
  },
  {
   "clip": "map-dialogue",
   "sel": ".maps figure:nth-of-type(2)",
   "label": "Dialogue and content map"
  },
  {
   "clip": "map-mix",
   "sel": ".maps figure:nth-of-type(3)",
   "label": "Mix and master map"
  },
  {
   "clip": "map-vocal",
   "sel": ".maps figure:nth-of-type(4)",
   "label": "Vocal production map"
  },
  {
   "clip": "map-spatial",
   "sel": ".maps figure:nth-of-type(5)",
   "label": "Spatial and creative map"
  }
 ]
};
