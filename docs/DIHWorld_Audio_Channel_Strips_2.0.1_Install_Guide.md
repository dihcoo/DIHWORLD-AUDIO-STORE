# DIHWorld Audio Channel Strips 2.0.1

This is the optional Logic channel-strip installer. It contains the current 84 approved DIHWorld Audio channel-strip settings and is separate from the plug-in installers.

## Updating from an earlier DIH release

1. Install `DIHWorld_Audio_Channel_Strips_2.0.1.pkg`.
2. Run `dihworld-audio-channel-strips-replace` from Terminal, or run the replacement script included with the package.
3. Reopen Logic Pro and rescan/reload the Channel Strip Setting menus if they were open.

The replacement is limited to the DIH manifest. Before moving any matching older DIH files, it creates a dated backup at `~/Music/Audio Music Apps/_CST_BACKUPS/`. Unrelated Logic channel strips are left in place. The old settings are moved to the backup rather than permanently deleted.

## Included commands

- `dihworld-audio-channel-strips-remove-old` — backs up and removes only channel-strip paths listed in the DIH manifest. It requires `--yes`.
- `dihworld-audio-channel-strips-replace` — runs the scoped removal, installs the 84 current settings, and verifies the manifest.

The package installs these commands under `/usr/local/bin` and keeps the replacement payload under `/usr/local/share/DIHWorldAudio/Channel Strips/`. The package does not install plug-ins or change Logic projects.

Release: 2.0.1  
Scope: Track, Bus/Aux, Master, Instrument/Drum Morpher and other current Logic folders  
Source of truth: the approved active Channel Strip Settings collection
