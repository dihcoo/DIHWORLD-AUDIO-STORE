# HCE BioRhythm - Technical Manual

Version 2.0.0. This reference describes the installed AU, VST3 and standalone macOS builds of the DMI TRACK Harmonic Coordinate Engine with BioRhythm.

## Product identity and formats

| Item | Value |
|---|---|
| AU | Instrument (`aumu`), subtype `HcB3`, manufacturer `DMI1` |
| AU and VST3 bundle ID | `com.dmitrack.hcebiorhythm` |
| Standalone bundle ID | `com.dmitrack.hcebiorhythm.standalone` |
| Version | 2.0.0 |
| Architecture | Universal x86_64 and arm64 |
| Minimum system | macOS 10.15 for Intel standalone; macOS 11 for Apple silicon and plug-in bundles |
| Inputs | MIDI and host parameters; no audio input bus |
| Output | Synthesized audio, up to eight enabled output channels |

The standalone app is a separate application, not a wrapper around the installed AU. It uses the current macOS default output through AVAudioEngine and attaches connected CoreMIDI sources. **Refresh MIDI Inputs** attaches sources added after launch. Its free-running playback context is 120 BPM; DAW transport is available in the plug-in formats.

## Signal and control path

MIDI performance and the selected 2/3/5 lattice coordinate drive the HCE voices. Gravity, Elevation, Rotation, Expansion, Orbit, Density and Path Memory shape the harmonic field. A separate BioRhythm control-rate layer can blend circadian and ultradian motion into those targets. The instrument's own audio drives the coherence and life-energy displays; they do not represent an external audio input or medical measurement.

**Voice Match** compensates for the number of sounding voices. **Output** then sets the user's level, followed by the DIH output ceiling. **DIH Engine** is a separate on/off comparison control from BioRhythm **Engine On**. Turning BioRhythm off can zero the six influence readouts without silencing the instrument.

The AU exposes 39 host parameters. Key ranges and defaults from the installed source are below; the host's Controls view exposes the complete list.

| Parameter | Range | Default |
|---|---|---|
| Gravity | 0 to 1 | 0.809 |
| Elevation | -2 to +2 | 0 |
| Rotation | -6 to +6 | 0 |
| Expansion | -4 to +4 | 0 |
| Orbit | 0 to 1 | 0 |
| Density | 1 to 3 | 1.618 |
| Path Memory | 0 to 1 | 0 |
| Output | -36 to +6 dB | 0 dB |
| BioRhythm Amount | 0 to 1 | 0.618 |
| BioRhythm Smoothing | 89 to 987 ms | 377 ms |
| Lattice Reference | 0.01 to 20000 Hz | 256.86873684 Hz |
| Polyphony | 1 to 16 | 16 |
| Pitch Bend Range | 1 to 12 semitones | 2 |
| Playback Speed | 0.25x to 4.00x | 1.00x |

MIDI Channel offers Omni or channels 1-16. MIDI Play offers Basic, Drone, Poly, Mono, Canon, Ambient, Choir and Performance. Session Interval offers 5, 10, 15, 20, 30, 45 and 60 minutes; Session Slot offers 1-8; Session Action recalls the current slot or advances to the next stored slot.

## Session and phrase transport

Play starts the interval timer and the selected preset's bundled MIDI phrase. Pause stops the timer and phrase, sends note-offs for notes held by the phrase, and allows the sound's release envelope to finish. Play after Pause restarts the phrase while continuing the remaining interval. The interval is a wall-clock timer; DAW Tempo Sync controls phrase timing.

With Loop off, a finished phrase reports **PHRASE COMPLETE** while the interval continues. At the end of a nonrepeating interval, Play turns off and the editor reports **SESSION COMPLETE**. With Loop on, the phrase repeats and another interval begins at the boundary. Switching Loop on after a one-shot phrase completes restarts it. The phrase scheduler places loop-boundary events inside the current audio buffer, including events at the start of the next pass. Host automation of Session Play follows the same transport state.

An eight-slot snapshot system stores parameter state. Host state or slot recall requests a performance reset on the next audio block so existing voices, envelope and phase memory do not leak into recalled settings. The standalone app saves controls and session state at `~/Library/Application Support/DMI TRACK/HCE BioRhythm/StandaloneState.xml` when it quits and restores that state on launch.

## Editor and routing

The editor has MAIN, BIO, ADV and STANDALONE views on one row. Its minimum is 940 x 705, with proportional enlargement to 1448 x 1086. MAIN and BIO show six current Bio-to-HCE influence percentages; ADV shows numeric values beside its left controls. The BIO audio-coherence readout occupies the footer. ADV **NEAREST MIDI** is computed from the selected harmonic node, while the live **NOTE** field reports MIDI input.

The AU and VST3 are instrument inserts, not audio effects. In Logic, place the AU on a software instrument track and route that track or its bus to Stereo Out. The standalone app follows the macOS default audio output. For an added MIDI device, use **Refresh MIDI Inputs** rather than assuming it is attached automatically.

## Installation paths and verification

| Format | System path |
|---|---|
| AU | `/Library/Audio/Plug-Ins/Components/HCE BioRhythm.component` |
| VST3 | `/Library/Audio/Plug-Ins/VST3/HCE BioRhythm.vst3` |
| Standalone | `/Applications/HCE BioRhythm.app` |

Do not keep duplicate user-level AU or VST3 bundles with the same identity. Quit the host before replacing installed bundles. The AU validator command is `auval -v aumu HcB3 DMI1`.
