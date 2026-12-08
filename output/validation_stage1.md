# V52 Stage 1 validation

- Blender: 5.3.0
- Status: executed in the connected Blender scene; stage-1 white blockout saved.
- Reference class: Vestas V52, 850 kW (brief).
- Verified task inputs: rotor diameter 52 m; hub height 55 m.
- Geometry check: blade loft radial envelope 52.00 m diameter; hub pivot world Z 55.00 m.
- Estimated geometry: tower radii/wall, nacelle envelope, blade airfoil stations/twist, flange and foundation details. Not OEM manufacturing data.
- Coordinates: metres; Z up; rotor shaft axis X; rotor front -X; nacelle rear +X.
- Scene objects: 41; mesh objects: 30; mesh vertices: 6544; source-mesh triangles (before modifier evaluation): 12996.
- Assembly roots: WT_ROOT > Tower/Foundation/Yaw_System; Nacelle_Yaw_Pivot > Rotor_Pivot > three blade pitch pivots.
- Render evidence: front, side, top, perspective PNGs in `previews/`.
- Reference limitation: no local references directory or included reference images/documents were found; internet links failed to load in this environment. Only values stated in AGENTS.md are treated as provided; all other geometry remains estimated.
- Scope: stage 1 proportions and white blockout only. Internal drivetrain, detailed tower access hardware, PBR art pass, explosion/drive animations and GLB reimport validation are not yet performed.
