# V52 Stage 2 validation

- Blender: 5.3.0
- Scene: V52_Stage2_Exterior
- Objects: 102 total; 91 mesh.
- Stage 2 structures: hollow tower split into 8 shell courses; annular joint flanges with bolt sets; inner access ladder and 4 service platforms; nacelle floor, front/rear bulkheads, removable side shells and roof cover; separate hub-root pitch pivots, bearing rings and collars.
- Coordinate checks: hub world Z 55.00 m; rotor diameter target 52 m; three root pivots are independent at 120-degree spacing.
- Source-mesh inventory is in `parts.json`.
- Previews: front, side, top and perspective in `previews/`.
- Stage 1 saved separately as `wind_turbine_stage1.blend`; stage 2 saved as `wind_turbine_stage2.blend`.
- Estimates: tower dimensions, wall thickness, nacelle shell thickness, internal access clearances and blade profile are not V52 manufacturing data. Reference files remain unavailable; see `references/reference_register.json`.
- Not in this phase: drivetrain internals, generator internals, hydraulics, wiring, explosion/drive animations, GLB export/reimport.
