#!/usr/bin/env python3
"""Generate a WiX v3 style source file accepted by msitools/wixl."""
from pathlib import Path
import sys
import xml.etree.ElementTree as ET

root = Path(sys.argv[1]).resolve()
out = Path(sys.argv[2]).resolve()
helper = Path(sys.argv[3]).resolve()
ET.register_namespace("", "http://schemas.microsoft.com/wix/2006/wi")
ns = "{http://schemas.microsoft.com/wix/2006/wi}"
wix = ET.Element(ns + "Wix")
product = ET.SubElement(wix, ns + "Product", {
    "Id": "{E5D4B251-FC7B-4C7F-BBE7-77446A9EE504}", "Name": "YA Tahwel",
    "Language": "1033", "Version": "$(var.ProductVersion)", "Manufacturer": "Motalim",
    "UpgradeCode": "{71DE4E14-BCB9-49B0-9D26-B0F970D2B3D0}"})
ET.SubElement(product, ns + "Package", {"InstallerVersion": "500", "Compressed": "yes", "InstallScope": "perUser", "Description": "YA Tahwel installer"})
ET.SubElement(product, ns + "MajorUpgrade", {"DowngradeErrorMessage": "A newer version of YA Tahwel is already installed."})
ET.SubElement(product, ns + "MediaTemplate", {"EmbedCab": "yes"})
for key, value in (("ARPCONTACT", "Motalim"),
                   ("ARPURLINFOABOUT", "https://github.com/motalim-ai/adawat"),
                   ("ARPHELPLINK", "https://github.com/motalim-ai/adawat/issues")):
    ET.SubElement(product, ns + "Property", {"Id": key, "Value": value})
directory = ET.SubElement(product, ns + "Directory", {"Id": "TARGETDIR", "Name": "SourceDir"})
local = ET.SubElement(directory, ns + "Directory", {"Id": "LocalAppDataFolder"})
programs = ET.SubElement(local, ns + "Directory", {"Id": "ProgramsFolder", "Name": "Programs"})
install = ET.SubElement(programs, ns + "Directory", {"Id": "INSTALLFOLDER", "Name": "YA Tahwel"})
menu = ET.SubElement(directory, ns + "Directory", {"Id": "ProgramMenuFolder"})
menuapp = ET.SubElement(menu, ns + "Directory", {"Id": "ProgramMenuDirectory", "Name": "YA Tahwel"})
components = []
counter = 0
dirs = {"": install}
for path in sorted(root.rglob("*")):
    if not path.is_file() or path.suffix.lower() in (".pdb", ".xml"):
        continue
    rel = path.relative_to(root)
    if rel.as_posix() == "YA-Tahwel.exe":
        continue
    parent = "" if rel.parent == Path(".") else rel.parent.as_posix()
    if parent not in dirs:
        parts = Path(parent).parts
        current = ""
        node = install
        for part in parts:
            current = f"{current}/{part}" if current else part
            if current not in dirs:
                did = f"D{len(dirs):04d}"
                dirs[current] = ET.SubElement(node, ns + "Directory", {"Id": did, "Name": part})
            node = dirs[current]
    counter += 1
    cid, fid = f"F{counter:04d}", f"File{counter:04d}"
    comp = ET.SubElement(dirs[parent], ns + "Component", {"Id": cid, "Guid": "*"})
    ET.SubElement(comp, ns + "File", {"Id": fid, "Source": str(path), "KeyPath": "yes"})
    components.append(cid)

exe = ET.SubElement(install, ns + "Component", {"Id": "MainExecutable", "Guid": "*"})
ET.SubElement(exe, ns + "File", {"Id": "YAExecutable", "Source": str(root / "YA-Tahwel.exe"), "KeyPath": "yes"})
components.append("MainExecutable")
uninst = ET.SubElement(install, ns + "Component", {"Id": "UninstallHelper", "Guid": "*"})
ET.SubElement(uninst, ns + "File", {"Id": "UninstallHelperFile", "Source": str(helper), "KeyPath": "yes"})
components.append("UninstallHelper")
shortcuts = ET.SubElement(menuapp, ns + "Component", {"Id": "StartMenuShortcuts", "Guid": "*"})
ET.SubElement(shortcuts, ns + "Shortcut", {"Id": "StartApplicationShortcut", "Name": "YA Tahwel", "Description": "YA Tahwel", "Target": "[#YAExecutable]", "WorkingDirectory": "INSTALLFOLDER"})
ET.SubElement(shortcuts, ns + "Shortcut", {"Id": "StartUninstallShortcut", "Name": "Uninstall YA Tahwel", "Target": "[#UninstallHelperFile]", "WorkingDirectory": "INSTALLFOLDER"})
ET.SubElement(shortcuts, ns + "RemoveFolder", {"Id": "RemoveProgramMenuDirectory", "On": "uninstall"})
ET.SubElement(shortcuts, ns + "RegistryValue", {"Root": "HKCU", "Key": "Software\\Motalim\\YA Tahwel", "Name": "StartMenuShortcuts", "Type": "integer", "Value": "1", "KeyPath": "yes"})
components.append("StartMenuShortcuts")
feature = ET.SubElement(product, ns + "Feature", {"Id": "MainFeature", "Title": "YA Tahwel", "Level": "1"})
for cid in components:
    ET.SubElement(feature, ns + "ComponentRef", {"Id": cid})
ET.indent(wix, space="  ")
ET.ElementTree(wix).write(out, encoding="utf-8", xml_declaration=True)
print(f"Generated {out} with {counter + 2} application components")
