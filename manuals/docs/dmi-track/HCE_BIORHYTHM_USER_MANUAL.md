# HCE BioRhythm — User Manual

Version 2.0.0. Covers installation, a quick start, the four editor views, the harmonic lattice and its controls, MIDI performance, path tools, the BioRhythm layer, the 66 factory presets, session automation, Voice Match, and troubleshooting.

## 1. What it is

HCE BioRhythm is a MIDI instrument built on a 2/3/5 harmonic lattice (the Harmonic Coordinate Engine). It combines polyphonic performance, interactive lattice movement, path memory, 24 bundled MIDI phrases, session automation, and an optional BioRhythm modulation layer. It is a co-installable edition of HCE with its own plugin code and bundle ID, so it installs beside base HCE without conflict.

It has no audio input. Its own synthesized output drives the visual telemetry. The AU is an instrument (`aumu`, code `HcB3`, manufacturer `DMI1`), delivered as AU, VST3 and Standalone.

**Best workflow:** choose a preset and MIDI Play mode, perform or place the lattice coordinate, shape Gravity, Orbit and Density, then add BioRhythm or Session Automation only when you want controlled evolution over time.

## 2. Quick start

| Step | Action |
|---|---|
| 1 | Load HCE BioRhythm as a software instrument and send it MIDI. |
| 2 | Choose a preset, then choose a MIDI Play mode such as Poly, Drone, Canon, Ambient, Choir or Performance. |
| 3 | Use **MAIN** for everyday playing. Click or drag the lattice to move the active harmonic coordinate. |
| 4 | Shape the field with Gravity, Orbit, Density and Output. Turn **BIO ENGINE ON** only when you want time-based movement around your current settings. |
| 5 | Use **ADVANCED** for the full lattice controls, path transforms, current harmonic readouts, Voice Match and Session Automation. |
| 6 | With many simultaneous voices, leave **VOICE MATCH** on so polyphony compensation stays smooth and predictable. |

## 3. Installing

Quit your DAW before installing the signed HCE BioRhythm 2.0.0 build. The AU and VST3 install in the system plug-in folders; the separate standalone application installs in `/Applications/`. Use the current installer for all three formats together.

- `HCE BioRhythm.component` → `/Library/Audio/Plug-Ins/Components/`
- `HCE BioRhythm.vst3` → `/Library/Audio/Plug-Ins/VST3/`
- `HCE BioRhythm.app` (Standalone) → `/Applications/`

Do not keep separate copies under `~/Library/Audio/Plug-Ins/`; duplicate bundle identifiers can make a host load the wrong build. If the host still shows the old build, run `killall -9 AudioComponentRegistrar`; if that is not enough, clear the host's AU cache (in Logic: `rm -rf ~/Library/Caches/AudioUnitCache`, then Plug-In Manager > Reset & Rescan Selection). To re-run Apple's validator:

```bash
auval -v aumu HcB3 DMI1
```

## 4. Routing

HCE is output-only: it has no input bus. It accepts any enabled output layout up to 8 channels. On wider buses, the synthesized stereo pair is fanned across the available channels instead of leaving channels above L/R silent.

## 5. The four views

The window opens at 940 × 705 and resizes proportionally up to 1448 × 1086. The 940 × 705 minimum keeps the Advanced controls readable. The four view tabs share one top row. The view choice is saved as plug-in UI state, not automation.

| View | Best use |
|---|---|
| **MAIN** | Everyday performance: preset, MIDI Play, Voice On, six Bio-to-HCE influence percentages, live status, interactive lattice, coherence orb, Gravity, Orbit, Density and Output. |
| **BIORHYTHM** | Dedicated Bio controls and telemetry: Engine On, Circadian, Ultradian, Intensity, Response, six Bio-to-HCE influence percentages, coherence orb, chakra rail, four-channel life energy, and the audio-coherence readout in the footer. |
| **ADVANCED** | Full HCE control set with numeric values beside the left controls: harmonic forces, current coordinate, ratio, frequency, cents, nearest harmonic-node MIDI note, pitch bend, movement, path tools, Voice Match, ANKH RESET, and Session Automation. |
| **STANDALONE** | Performance-focused view for the standalone app: lattice, Gravity, Orbit, Output, Bio Amount and Voice On. |

## 6. Harmonic lattice and performance

| Control | Range | Default | What it does |
|---|---|---|---|
| Power | On/Off | On | Master engine on/off. |
| Pulse | On/Off | On | Autonomous lattice drone. |
| Origin | C to B | D | Root pitch class of the lattice. |
| Gravity | 0 to 1 | 0.809 | Tonal pull and attack restraint. |
| Ascension / Elevation | −2 to +2 | 0 | Octave-axis lattice displacement (p2). |
| Rotation | −6 to +6 | 0 | Perfect-fifth-axis movement (p3). |
| Expansion | −4 to +4 | 0 | Major-third-axis movement (p5). |
| Orbit | 0 to 1 | 0 | Per-voice stereo motion depth. |
| Density | 1 to 3 | 1.618 | Amount of fifth and third lattice energy introduced. |
| Path Memory | 0 to 1 | 0 | Weights path pressure and resonant retention. |
| Output | −36 to +6 dB | 0 dB | Master output level. |
| Voice Match | On/Off | On | Polyphony compensation (see Section 9). |

### 6.1 Interactive lattice

Click or drag inside the lattice to choose the active coordinate. In Advanced, the six direction controls move one lattice step at a time. The right-side readouts show coordinate, octave-normalized ratio, frequency, cents from reference, nearest MIDI note, pitch-bend offset and harmonic level. Double-clicking the lattice clears the path and coordinate. Incoming MIDI notes also select the nearest lattice coordinate, so performance and the visual selection stay together.

### 6.2 Path tools

| Tool | Action |
|---|---|
| CLEAR | Clear the current harmonic path. |
| REPLAY | Play the stored path again. |
| RETROGRADE | Reverse the path order. |
| MIRROR | Mirror the path movement. |
| ROTATE | Rotate the stored path clockwise. |

## 7. MIDI

MIDI Play modes: Basic, Drone, Poly, Mono, Canon, Ambient, Choir and Performance. The mode controls how the bundled MIDI phrase and performance system behaves. Presets also choose an appropriate Play mode.

| Control | Range | Default |
|---|---|---|
| MIDI Voices (VOICE ON) | On/Off | On |
| MIDI Channel | Omni, 1 to 16 | Omni |
| Polyphony | 1 to 16 voices | 16 |
| Mono Mode / Legato | On/Off | Off |
| Pitch Bend Range | 1 to 12 semitones | 2 |
| Velocity / Aftertouch / Mod Wheel Amount | 0 to 1 | 0.809 / 0.618 / 0.618 |
| Sustain | On/Off | On |
| Lattice Reference | 0.01 to 20000 Hz | 256.869 Hz |

Voice On is the global MIDI-note-input switch. HCE responds to velocity, aftertouch, mod wheel, pitch bend and sustain.

## 8. BioRhythm

BioRhythm is a deterministic control-rate modulation source. It does not process audio directly and is not a medical or diagnostic system. The current build uses local circadian and ultradian timing; live-sensor input is disabled.

| Control | Range / Default | Use |
|---|---|---|
| ENGINE ON | Off by default | Enables BioRhythm modulation. |
| INTENSITY / Amount | 0 to 1 (0.618) | How strongly Bio movement is blended around the current HCE settings. |
| CIRCADIAN | On by default | Includes the approximately 24-hour cycle component. |
| ULTRADIAN | On by default | Includes the approximately 90-minute cycle component. |
| RESPONSE / Smoothing | 89 to 987 ms (377 ms) | How quickly the modulation glides toward new targets. |

### 8.1 What the Bio screen shows

| Display | Meaning |
|---|---|
| Bio → HCE Influence | How much the current Bio frame is actually moving the HCE targets. |
| Coherence Orb | Visualizes the instrument output coherence, detected frequency and display phase. |
| Life Energy | Physical, Emotional, Intellectual and Intuitive curves derived from the synthesized output telemetry. |
| Chakra Rail | Highlights the matching anchored chakra-tone preset when one is active. |
| WAITING FOR AUDIO | HCE is not producing enough output for self-analysis. Play a note or check Power, Voice On and Output. |

These visuals are creative telemetry of the instrument's own output. They are not health measurements.

## 9. Voice Match

VOICE MATCH is not input and output loudness matching, because HCE is an instrument with no input signal to compare against. It smoothly compensates for the number of sounding voices using shared polyphony compensation, so dense chords avoid large level jumps. Turn it off only if you want raw voice summing.

## 10. Presets

The bank contains 66 factory presets: 59 shared HCE presets plus 7 Chakra presets.

| Category | Presets |
|---|---|
| CANON | 24 |
| SOLFEGGIO | 15 |
| TUNINGS | 4 |
| SACRED GEOMETRY | 4 |
| PLANETARY | 7 |
| HARMONIC FIELD | 5 |
| CHAKRA | 7 |

The Chakra presets are Root 396 Hz, Sacral 417 Hz, Solar 528 Hz, Heart 639 Hz, Throat 741 Hz, Third Eye 852 Hz and Crown 963 Hz. Preset changes also choose an appropriate MIDI Play mode and can set the lattice reference for anchored-frequency programs.

**ANKH RESET** does not reload the preset. It clears the harmonic path and coordinate. Reselect the preset if you want its complete starting state again.

## 11. Session automation and phrase playback

The Advanced view contains an 8-slot snapshot system. Each slot stores the HCE parameter state. The workflow controls stay intact when a slot is recalled, so recalling a sound does not change the automation command itself.

| Control | Range | Use |
|---|---|---|
| PLAY / PAUSE | | Starts or pauses the session timer and the preset’s bundled MIDI phrase. Pause releases held phrase notes into their natural decay. |
| STORE / RECALL / CLEAR | | Store, recall or clear the selected snapshot slot. |
| Slot | 1 to 8 | Selects the snapshot target. |
| Interval | 5 / 10 / 15 / 20 / 30 / 45 / 60 min | Time between automatic actions (default 5 min). |
| Action | Recall Current / Advance Next | Whether each interval recalls the selected slot or advances through stored slots. |
| LOOP | On/Off | Repeats the MIDI phrase and starts another interval when a session interval completes. Turning it on after a one-shot phrase completes restarts the phrase. |
| DAW SYNC | On/Off | When on, bundled phrases and path replay follow host quarter-note timing. Free mode uses a 420 ms path step. |
| Speed | 0.25× to 4.00× | Multiplies phrase and path playback speed in either timing mode. |

A nonrepeating phrase shows **PHRASE COMPLETE** while the interval timer continues. At the end of a nonrepeating interval, **SESSION COMPLETE** appears and Play switches off. Press Play to begin a new interval. Play after Pause restarts the phrase while continuing the remaining interval. Host automation of Play follows the same timer behavior. DAW Tempo Sync controls phrase timing; the interval is a wall-clock timer.

### 11.1 State recall

Restoring a host session or an automation snapshot requests a safe performance reset at the next audio block. Active voices, envelopes, oscillator and Bio phases, phrase position, Voice Match state and live telemetry are reset together, so old performance memory does not bleed into the recalled state.

## 12. Troubleshooting

| Symptom | What to check |
|---|---|
| No sound | Check Power, Voice On, incoming MIDI and Output. In the standalone app, also check the macOS default output device. |
| Bio says WAITING FOR AUDIO | The instrument is not producing enough output for telemetry. Play a note; there is no external audio input. |
| Cannot find Elevation, Rotation or Path Memory | Switch to ADVANCED. Main exposes only the most important performance controls. |
| Session recalls the wrong sound | Confirm the selected Slot and whether Action is Recall Current or Advance Next Stored. |
| Phrase or path timing feels wrong | Check DAW SYNC and Playback Speed. In Free mode the internal path step is 420 ms before speed scaling. |
| Level drops with large chords | Voice Match is compensating for the number of sounding voices. |
| Host shows an old version | Quit the host and rescan plug-ins in its plug-in manager. Confirm there is no user-level duplicate of the same HCE bundle. |
| Standalone does not see a newly connected MIDI device | Choose **HCE BioRhythm > Refresh MIDI Inputs**. |
| Standalone does not follow Logic’s transport | The separate app has no DAW transport. Load the AU or VST3 in a host for DAW Tempo Sync. |

## Output behaviour (1.0.11 update)

HCE now calls the DIH Engine at its canon share, level-matched so your gainstaging holds. The final stage is the canon output ceiling, which bends peaks smoothly instead of clipping them at .809.

## DIH Engine button (1.0.12 update)

The **DIH ENGINE** button switches the DIH Engine on and off so you can compare the two. It defaults to on, glides so it never clicks, and presets do not change it. It is separate from the **ENGINE ON** button, which controls BioRhythm modulation only.

## Preset levels

Every preset plays a shared MIDI phrase at about -24 dB RMS. The level is set inside each preset; Output is not touched, and presets do not move it.

## 13. Standalone application

The universal HCE BioRhythm application runs without the AU or VST3. It uses the current macOS default audio output and listens to connected CoreMIDI sources. Choose **HCE BioRhythm > Refresh MIDI Inputs** after connecting a new device. The app opens on the simplified **STANDALONE** view; MAIN, BIO and ADV remain available. Its free-running playback context is 120 BPM. It saves and restores controls and session state at `~/Library/Application Support/DMI TRACK/HCE BioRhythm/StandaloneState.xml`. Intel requires macOS 10.15 or later; Apple silicon requires macOS 11 or later.

The six Bio-to-HCE percentages are readings of the current influence, not separate controls. With Bio Engine off, these readings may be zero while HCE still produces audio. The Advanced **NEAREST MIDI** value describes the selected harmonic node; **NOTE** reports live incoming MIDI.
