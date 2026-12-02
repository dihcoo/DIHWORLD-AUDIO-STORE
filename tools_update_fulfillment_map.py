#!/usr/bin/env python3
"""Point every fulfillment-map row at its current installer and fill checksums from each release's SHA256SUMS.txt.
Re-run after any installer build:  python3 ~/Development/DIHWorldAudio_Storefront/tools_update_fulfillment_map.py"""
import csv, glob, os, sys
HOME_REAL = "/Users/hakeemsalaam"
HOME = os.environ.get("DIH_HOME", os.path.expanduser("~") if os.path.isdir(os.path.expanduser("~/Development")) else HOME_REAL)
DEV = os.path.join(HOME, "Development")
FIN = os.path.join(DEV, "DIH_BUILDS/DIH_FINISHED")
MAP = os.path.join(DEV, "DIHWorldAudio_Storefront/data/fulfillment-map-20260703.csv")
MANUAL = "https://dihworldaudio.com/manuals/"

def release(kind, key):
    """kind: FAMILIES_CURRENT | STOREFRONT_CURRENT | COMPLETE"""
    if kind == "COMPLETE":
        dirs = sorted(glob.glob(f"{FIN}/BULK_RELEASES/DIHWORLD_AUDIO_COMPLETE_RELEASE_*"))
    else:
        dirs = sorted(glob.glob(f"{FIN}/{kind}/{key}/*"))
    return dirs[-1] if dirs else None

IND = {  # SKU suffix -> roster key
 "GOLD":"GOLD","SILVER":"SILVER","WPR":"WPR","AEGIS-NOVA":"AEGIS_NOVA","TRIPLER":"TRIPLER","ECHOLOCATE":"ECHOLOCATE",
 "APIS":"APIS","PTAHTUBE":"PTAHTUBE","KHEPRI":"KHEPRI","SOVEREIGN":"SOVEREIGN","ANKH":"ANKH","SPHYNX":"SPHYNX","MAAT":"MAAT",
 "HORIZON-X":"HORIZON_X","PLATINUM":"PLATINUM","IMHOTEP":"IMHOTEP","AUSET":"AUSET","AUSAR":"AUSAR",
 "DEPTH-IMPACT-HYBRID-X":"DEPTH_IMPACT_HYBRID_X","PARALLAX":"PARALLAX","NSR":"NSR","ANUBIS":"ANUBIS","OTIS":"OTIS","DEBO":"DEBO",
 "LOOKOUT":"LOOKOUT","DRUMKRUSHGLUE":"DRUMKRUSHGLUE","MARIANA":"MARIANA","MONOLITH":"MONOLITH","DEPTH-BOOST-PRO":"DEPTH_BOOST_PRO",
 "NTRPL":"NTRPL","NTRSTLLR":"NTRSTLLR","CATHEDRAL":"CATHEDRAL","SACREDVERB":"SACREDVERB","THOTH":"THOTH","TEHUTI":"TEHUTI","AU":"AU",
 "DRUM-MORPHER":"DRUM_MORPHER","BALLPARK":"BALLPARK","SLOTMACHINE":"SLOTMACHINE","ARCHAEOLOGIST-X":"ARCHAEOLOGIST_X",
 "SERQET":"SERQET","SESHAT":"SESHAT"}
OTHER = {
 "DIH-FAM-VOCAL-MIC-SOURCE":("STOREFRONT_CURRENT","FAM_VOCAL_MIC_SOURCE"),"DIH-BUNDLE-VOCAL-CAPTURE":("STOREFRONT_CURRENT","FAM_VOCAL_MIC_SOURCE"),
 "DIH-FAM-COLOR-AMP-TAPE":("STOREFRONT_CURRENT","FAM_COLOR_AMP_TAPE"),"DIH-BUNDLE-COLOR-AMP-TAPE":("STOREFRONT_CURRENT","FAM_COLOR_AMP_TAPE"),
 "DIH-FAM-MASTERING-CORE":("STOREFRONT_CURRENT","FAM_MASTERING_CORE"),
 "DIH-FAM-MASTER-FIELD":("STOREFRONT_CURRENT","IND_IMHOTEP"),
 "DIH-FAM-FIELD-TONE-BALANCE":("STOREFRONT_CURRENT","FAM_FIELD_TONE_BALANCE"),
 "DIH-FAM-DIMENSIONAL-IMPACT-MOVE":("STOREFRONT_CURRENT","FAM_DIMENSIONAL_IMPACT_MOVE"),
 "DIH-FAM-DYNAMICS-GUARD":("STOREFRONT_CURRENT","FAM_DYNAMICS_GUARD"),"DIH-BUNDLE-DYNAMICS-GUARD":("STOREFRONT_CURRENT","FAM_DYNAMICS_GUARD"),
 "DIH-FAM-BASS-LOW-END":("FAMILIES_CURRENT","BASS_LOW_END"),"DIH-BUNDLE-BASS-FOUNDATION":("FAMILIES_CURRENT","BASS_LOW_END"),
 "DIH-FAM-FX-SPATIAL":("STOREFRONT_CURRENT","FAM_FX_SPATIAL"),
 "DIH-FAM-HARMONICS-PITCH":("FAMILIES_CURRENT","HARMONICS_PITCH"),
 "DIH-FAM-DRUM-INSTRUMENT":("STOREFRONT_CURRENT","FAM_DRUM_INSTRUMENT"),"DIH-BUNDLE-DRUM-DESIGN":("STOREFRONT_CURRENT","FAM_DRUM_INSTRUMENT"),
 "DIH-FAM-CREATIVE-TRANSFORM":("STOREFRONT_CURRENT","FAM_CREATIVE_TRANSFORM"),
 "DIH-FAM-UTILITY-OBSERVATION":("STOREFRONT_CURRENT","IND_SESHAT"),
 "DIH-CORE-BUNDLE":("FAMILIES_CURRENT","CORE_BUNDLE"),
 "DIH-BUNDLE-MASTER-BUS":("STOREFRONT_CURRENT","BUN_MASTER_BUS"),
 "DIH-BUNDLE-SPATIAL-MOTION":("STOREFRONT_CURRENT","BUN_SPATIAL_MOTION"),
 "DIH-BUNDLE-CREATIVE-LAB":("STOREFRONT_CURRENT","BUN_CREATIVE_LAB"),
 "DIH-COMPLETE-COLLECTION":("COMPLETE",""),"DIH-LEGACY-FOUNDER-LIFETIME":("COMPLETE",""),
 "DIH-LEGACY-LIFETIME":("COMPLETE",""),"DIH-LEGACY-STUDIO-LIFETIME":("COMPLETE",""),
}
def target(sku):
    if sku in OTHER: return OTHER[sku]
    s = sku[4:]
    if s in IND: return ("STOREFRONT_CURRENT", "IND_" + IND[s])
    return None

def real(p):  # store paths as they are on the Mac
    return p.replace(HOME, HOME_REAL, 1) if p else ""

rows = list(csv.DictReader(open(MAP, newline="")))
fields = list(rows[0].keys())
ready = waiting = 0
for r in rows:
    t = target(r["SKU"])
    if not t: continue
    rel = release(*t)
    pkg = dmg = None; sums = {}
    if rel:
        pkg = next(iter(glob.glob(rel + "/*.pkg")), None); dmg = next(iter(glob.glob(rel + "/*.dmg")), None)
        sp = os.path.join(rel, "SHA256SUMS.txt")
        if os.path.exists(sp):
            for line in open(sp):
                h, _, n = line.strip().partition("  "); sums[os.path.basename(n.lstrip("*"))] = h
    r["Mac PKG Path"] = real(pkg); r["Mac DMG Path"] = real(dmg)
    r["Mac PKG SHA256"] = sums.get(os.path.basename(pkg), "") if pkg else ""
    r["Mac DMG SHA256"] = sums.get(os.path.basename(dmg), "") if dmg else ""
    r["SHA256 Source"] = real(os.path.join(rel, "SHA256SUMS.txt")) if sums else ""
    r["Windows Installer Path"] = ""; r["Windows SHA256"] = ""
    r["Manual Path"] = MANUAL
    if pkg and dmg and r["Mac PKG SHA256"] and r["Mac DMG SHA256"]:
        ready += 1
        if r["Release Gate Status"] in ("PACKAGE_ASSEMBLY_NEEDED", "INSTALLER_BUILD_NEEDED", "READY_FOR_UPLOAD_URL"):
            r["Release Gate Status"] = "READY_FOR_PROTECTED_UPLOAD"
        if r["Next Action"].startswith("Build installer"): r["Next Action"] = "Upload to delivery-service storage"
    else:
        waiting += 1
        if r["Release Gate Status"] == "TERMS_NEEDED": continue
        r["Release Gate Status"] = "INSTALLER_BUILD_NEEDED"
        key = t[1] or "COMPLETE"
        script = "build_family_bundles_20261029.sh" if t[0] == "FAMILIES_CURRENT" else "build_storefront_installers_20261029.sh"
        r["Next Action"] = f"Build installer: bash ~/Development/DIH_BUILDS/tools/{script} {key}"
w = csv.DictWriter(open(MAP, "w", newline=""), fieldnames=fields); w.writeheader(); w.writerows(rows)
print(f"{ready} rows have a current signed installer with checksums; {waiting} rows still need their installer built.")
