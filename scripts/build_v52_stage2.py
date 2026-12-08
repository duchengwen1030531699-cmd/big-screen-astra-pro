"""Build V52-reference stage 2 over the live stage-1 scene and save a new version.
Run inside Blender via Blender Codex MCP. All unpublished geometry remains estimated.
"""
import bpy, math, json, os
from mathutils import Vector, Matrix
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..')); OUT=os.path.join(ROOT,'output'); PRE=os.path.join(OUT,'previews')
scene=bpy.context.scene
if scene.name not in {'V52_Stage1_Whiteblock','V52_Stage2_Exterior'}: raise RuntimeError('Open the V52 Stage 1 or Stage 2 scene before running this stage script.')
COL={c.name:c for c in bpy.data.collections}
rotor_ref=bpy.data.objects.get('Rotor_Pivot')
pitch_refs=[bpy.data.objects.get('Blade_%d_Pitch_Pivot'%i) for i in (1,2,3)]
blade_refs=[bpy.data.objects.get('Rotor_Blade_%d_Airfoil_Loft_Estimated'%i) for i in (1,2,3)]
if not rotor_ref or any(x is None for x in pitch_refs+blade_refs):
    raise RuntimeError('Stage 1 is missing Rotor_Pivot, pitch pivots or blade meshes; no modifications made.')

def move(o,c):
    for old in list(o.users_collection): old.objects.unlink(o)
    COL[c].objects.link(o)
def mat(name,color,rough=.65,metal=0):
    m=bpy.data.materials.get(name) or bpy.data.materials.new(name);m.diffuse_color=(*color,1);m.use_nodes=True
    bs=next(n for n in m.node_tree.nodes if n.bl_idname=='ShaderNodeBsdfPrincipled');bs.inputs['Base Color'].default_value=(*color,1);bs.inputs['Roughness'].default_value=rough;bs.inputs['Metallic'].default_value=metal
    return m
PAINT=mat('Prototype White',(.73,.76,.78)); STEEL=mat('Stage2 Tower Steel',(.48,.53,.57),.48,.25); DARK=mat('Stage2 Interior Steel',(.19,.23,.26),.52,.45); GLASS=mat('Nacelle Window Tint',(.18,.23,.26),.25,.1)
def parent_keep(o,p):
    bpy.context.view_layer.update();o.parent=p;bpy.context.view_layer.update();o.matrix_parent_inverse=p.matrix_world.inverted();bpy.context.view_layer.update()
def cube(name,loc,dims,coll,material=PAINT,bevel=.02):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.name=name;o.dimensions=dims;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);o.data.materials.append(material)
    if bevel:
        b=o.modifiers.new('Edge radius estimated','BEVEL');b.width=bevel;b.segments=2;o.modifiers.new('Weighted normals','WEIGHTED_NORMAL')
    move(o,coll);return o
def mesh_obj(name,verts,faces,coll,material):
    me=bpy.data.meshes.new(name+'_Mesh');me.from_pydata(verts,[],faces);me.materials.append(material);me.update();o=bpy.data.objects.new(name,me);COL[coll].objects.link(o);return o
def ring_mesh(name,z,rout,rin,thick,coll,material,segments=96):
    verts=[]
    for zz,rr in [(z-thick/2,rout),(z+thick/2,rout),(z-thick/2,rin),(z+thick/2,rin)]:
        verts.extend((rr*math.cos(2*math.pi*i/segments),rr*math.sin(2*math.pi*i/segments),zz) for i in range(segments))
    faces=[]
    for i in range(segments):
        j=(i+1)%segments
        faces += [(i,j,segments+j,segments+i),(2*segments+j,2*segments+i,3*segments+i,3*segments+j),(i,2*segments+i,2*segments+j,j),(segments+i,segments+j,3*segments+j,3*segments+i)]
    return mesh_obj(name,verts,faces,coll,material)
def append_box(v,f,center,size):
    x,y,z=center;dx,dy,dz=(q/2 for q in size);base=len(v)
    v.extend([(x-dx,y-dy,z-dz),(x+dx,y-dy,z-dz),(x+dx,y+dy,z-dz),(x-dx,y+dy,z-dz),(x-dx,y-dy,z+dz),(x+dx,y-dy,z+dz),(x+dx,y+dy,z+dz),(x-dx,y+dy,z+dz)])
    f.extend([tuple(base+i for i in face) for face in [(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]])
def multi_boxes(name,boxes,coll,material):
    v=[];f=[]
    for center,size in boxes:append_box(v,f,center,size)
    return mesh_obj(name,v,f,coll,material)
def torus(name,loc,major,minor,coll,material,rotation=(0,0,0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=major,minor_radius=minor,major_segments=64,minor_segments=10,location=loc,rotation=rotation);o=bpy.context.object;o.name=name;o.data.materials.append(material);move(o,coll);return o
# Remove any previous stage-2 additions for deterministic reruns.
for o in list(bpy.data.objects):
    if o.name.startswith('S2_'): bpy.data.objects.remove(o,do_unlink=True)
# Replace single-shell tower and solid flange discs with modular hollow conical courses.
for name in ['Tower_Shell_Hollow_Estimated']+[o.name for o in bpy.data.objects if o.name.startswith('Tower_Flange_')]:
    o=bpy.data.objects.get(name)
    if o:bpy.data.objects.remove(o,do_unlink=True)
levels=[(0,2.05),(7,1.78),(14,1.53),(21,1.34),(28,1.18),(35,1.04),(42,.93),(49,.84),(54.2,.78)]
N=96;wall=.032;tower_root=bpy.data.objects['Tower']
for k in range(len(levels)-1):
    z0,r0=levels[k];z1,r1=levels[k+1];v=[]
    for z,r in [(z0,r0),(z1,r1),(z0,r0-wall),(z1,r1-wall)]:v.extend((r*math.cos(2*math.pi*i/N),r*math.sin(2*math.pi*i/N),z) for i in range(N))
    f=[]
    for i in range(N):
        j=(i+1)%N
        f += [(i,j,N+j,N+i),(2*N+j,2*N+i,3*N+i,3*N+j),(i,2*N+i,2*N+j,j),(N+i,N+j,3*N+j,3*N+i)]
    sec=mesh_obj('S2_Tower_Section_%02d'%(k+1),v,f,'Tower',PAINT);parent_keep(sec,tower_root)
    # internal ring stiffener at each section end is structural dressing, not a tested load design.
    torus('S2_Section_Stiffener_%02d'%(k+1),(0,0,z1-.12),r1-wall-.05,.035,'Tower',DARK)
# Annular joint flanges at every course seam; 20 repeated bolt heads per seam as one mesh per course.
for k,(z,r) in enumerate(levels):
    rout=r+.075;rin=max(.18,r-.13)
    flange=ring_mesh('S2_Tower_Joint_Flange_%02d'%k,z,rout,rin,.12,'Tower',STEEL);parent_keep(flange,tower_root)
    boxes=[]
    for i in range(20):
        a=2*math.pi*i/20;rr=r+.075
        boxes.append(((rr*math.cos(a),rr*math.sin(a),z+.09),(.10,.10,.055)))
    bolts=multi_boxes('S2_Flange_Bolts_%02d'%k,boxes,'Tower',DARK);parent_keep(bolts,tower_root)
# Anchor ring and anchors at the foundation.
ring_mesh('S2_Base_Anchor_Ring',.08,2.20,1.78,.18,'Foundation',STEEL)
boxes=[]
for i in range(24):
    a=2*math.pi*i/24;rr=1.97;boxes.append(((rr*math.cos(a),rr*math.sin(a),.22),(.12,.12,.22)))
mesh_obj('S2_Foundation_Anchor_Bolts',*[[]] ) if False else None
v=[];f=[]
for center,size in boxes:append_box(v,f,center,size)
mesh_obj('S2_Foundation_Anchor_Bolts',v,f,'Foundation',DARK)
# Door hatch frame, sill, handle, and lower service step.
cube('S2_Tower_Door_Frame',(0,-2.08,1.35),(1.08,.12,1.98),'Tower',STEEL,.06)
cube('S2_Tower_Door_Panel',(0,-2.16,1.35),(.84,.10,1.76),'Tower',DARK,.045)
cube('S2_Tower_Door_Handle',(.28,-2.23,1.38),(.08,.05,.22),'Tower',STEEL,.025)
cube('S2_Tower_Entry_Step',(0,-2.36,.28),(1.25,.55,.18),'Foundation',STEEL,.04)
# Internal ladder: rails track the tapered inner wall; rungs form one mesh object.
ladder_boxes=[]
for z in [1.7+i*.5 for i in range(105) if 1.7+i*.5<54]:
    t=z/54.2;radius=2.05+(0.78-2.05)*t; y=-(radius-wall-.18)
    for x in (-.24,.24): ladder_boxes.append(((x,y,z),(.055,.065,.16)))
    ladder_boxes.append(((0,y,z),(.46,.055,.045)))
ladder=multi_boxes('S2_Internal_Access_Ladder',ladder_boxes,'Tower',DARK);parent_keep(ladder,tower_root)
# Interior service platforms and a small cable riser; circular floors are annular to preserve a central opening.
for z in (14,28,42,52):
    t=z/54.2;r=2.05+(.78-2.05)*t
    floor=ring_mesh('S2_Internal_Service_Platform_%02d'%z,z,r-.12,max(.22,r-.62),.09,'Tower',STEEL,64);parent_keep(floor,tower_root)
# Nacelle exterior converted from solid boxes to a hollow, panelized removable shell.
for name in ['Nacelle_Main_Envelope','Nacelle_Front_Cowl','Nacelle_Removable_Side_Cover_Port','Nacelle_Removable_Side_Cover_Starboard','Nacelle_Removable_Roof_Cover']:
    o=bpy.data.objects.get(name)
    if o:bpy.data.objects.remove(o,do_unlink=True)
yaw=bpy.data.objects['Nacelle_Yaw_Pivot']
def nacpanel(name,loc,dims,bevel=.06):
    p=cube(name,loc,dims,'Nacelle_Exterior',PAINT,bevel);parent_keep(p,yaw);return p
nacpanel('S2_Nacelle_Floor_Plate',(1.20,0,55.18),(9.55,3.0,.18))
nacpanel('S2_Nacelle_Port_Removable_Shell',(1.20,-1.58,56.38),(9.55,.16,2.25),.08)
nacpanel('S2_Nacelle_Starboard_Removable_Shell',(1.20,1.58,56.38),(9.55,.16,2.25),.08)
nacpanel('S2_Nacelle_Roof_Removable_Cover',(1.20,0,57.58),(9.55,3.18,.18),.08)
nacpanel('S2_Nacelle_Front_Bulkhead',(-3.62,0,56.38),(.18,3.0,2.25))
nacpanel('S2_Nacelle_Rear_Bulkhead',(6.02,0,56.38),(.18,3.0,2.25))
# Rounded external nose/cowl with longitudinal ellipsoid envelope; independent shell component.
bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=24,location=(-4.18,0,56.38));nose=bpy.context.object;nose.name='S2_Nacelle_Nose_Cowl';nose.scale=(1.22,1.48,1.20);bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);nose.data.materials.append(PAINT);move(nose,'Nacelle_Exterior');parent_keep(nose,yaw)
# Port/starboard service panel seams, latch bars and removable roof lifting pads.
for side in (-1,1):
    for x in (-2.55,.2,3.0,5.0):
        cube('S2_Nacelle_Panel_Seam',(x,side*1.67,56.38),(.035,.025,2.04),'Nacelle_Exterior',STEEL,.008)
    for x in (-2.55,4.9):cube('S2_Nacelle_Cover_Latch',(x,side*1.72,56.25),(.16,.10,.12),'Nacelle_Exterior',DARK,.025)
for x in (-2.5,4.9):cube('S2_Roof_Lift_Pad',(x,0,57.72),(.36,.28,.12),'Nacelle_Exterior',STEEL,.035)
# Correct pitch pivots: each origin is at its own radial blade root, axis follows the blade span.
rotor=rotor_ref;hub_radius=1.55
for i,deg in enumerate((0,120,240),1):
    pitch=pitch_refs[i-1];blade=blade_refs[i-1]
    # Relink pivot to rotor with zero inverse; locate at blade root in rotor local coordinates.
    pitch.parent=rotor;pitch.matrix_parent_inverse=Matrix.Identity(4);a=math.radians(deg)
    pitch.location=(0,hub_radius*math.cos(a),hub_radius*math.sin(a));pitch.rotation_mode='XYZ';pitch.rotation_euler=(a,0,0)
    # Rebase existing airfoil sections at the root bearing; radial tip remains 26 m from shaft.
    if not blade.get('stage2_rebased'):
        for vert in blade.data.vertices: vert.co.y-=hub_radius
        blade['stage2_rebased']=True
    blade.parent=pitch;blade.matrix_parent_inverse=Matrix.Identity(4);blade.location=(0,0,0);blade.rotation_euler=(0,0,0)
    # Independent pitch bearing ring on the root axis, and a separate root collar.
    bpy.ops.mesh.primitive_torus_add(major_radius=.70,minor_radius=.075,major_segments=48,minor_segments=10,location=(0,0,0),rotation=(math.pi/2,0,0))
    bearing=bpy.context.object;bearing.name='S2_Blade_%d_Pitch_Bearing_Ring'%i;bearing.data.materials.append(STEEL);move(bearing,'Rotor');bearing.parent=pitch;bearing.matrix_parent_inverse=Matrix.Identity(4);bearing.location=(0,.18,0)
    collar=cube('S2_Blade_%d_Root_Collar'%i,(0,0,0),(1.35,.38,1.35),'Rotor',DARK,.06);collar.parent=pitch;collar.matrix_parent_inverse=Matrix.Identity(4);collar.location=(0,.46,0)
# Blender unit consistency and evidence renders (studio workbench makes white blockout legible).
scene.unit_settings.system='METRIC';scene.unit_settings.scale_length=1.0
orig_engine=scene.render.engine;orig_res=(scene.render.resolution_x,scene.render.resolution_y)
scene.render.engine='BLENDER_WORKBENCH';scene.render.resolution_x=900;scene.render.resolution_y=1200;scene.render.resolution_percentage=100;scene.render.image_settings.file_format='PNG'
for screen in bpy.data.screens:
  for area in screen.areas:
    if area.type=='VIEW_3D':
      sh=area.spaces.active.shading;sh.light='STUDIO';sh.color_type='MATERIAL';sh.show_cavity=True;sh.show_shadows=True;sh.show_specular_highlight=True
      sh.background_type='WORLD';sh.show_object_outline=True
scene.display.shading.light='STUDIO'
def aim(o,target):o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
def render(name,loc,target,scale):
    bpy.ops.object.camera_add(location=loc);cam=bpy.context.object;cam.name='S2_Camera_'+name;cam.data.type='ORTHO';cam.data.ortho_scale=scale;aim(cam,target);move(cam,'Presentation');scene.camera=cam;scene.render.filepath=os.path.join(PRE,name+'.png');bpy.ops.render.render(write_still=True);bpy.data.objects.remove(cam,do_unlink=True)
render('front',(-95,0,41),(0,0,41),92);render('side',(0,-95,41),(0,0,41),92);render('top',(0,0,115),(0,0,26),72);render('perspective',(-76,-92,73),(0,0,40),100)
scene.render.engine=orig_engine;scene.render.resolution_x,scene.render.resolution_y=orig_res
# Save updated parts inventory and stage report.
scene.name='V52_Stage2_Exterior'
parts=[]
for o in sorted(bpy.data.objects,key=lambda x:x.name):
    if o.type in {'MESH','EMPTY'} and o.name!='WT_ROOT':parts.append({'id':o.name,'parent':o.parent.name if o.parent else None,'object_type':o.type,'collections':[c.name for c in o.users_collection],'estimated':True,'source':'V52 reference brief / generic wind turbine geometry'})
with open(os.path.join(OUT,'parts.json'),'w') as fp:json.dump({'coordinate_system':'Blender world metres, Z up, rotor axis X; glTF exporter converts to Y up.','parts':parts},fp,indent=2)
report='''# V52 Stage 2 validation\n\n- Blender: %s\n- Scene: %s\n- Objects: %d total; %d mesh.\n- Stage 2 structures: hollow tower split into %d shell courses; annular joint flanges with bolt sets; inner access ladder and 4 service platforms; nacelle floor, front/rear bulkheads, removable side shells and roof cover; separate hub-root pitch pivots, bearing rings and collars.\n- Coordinate checks: hub world Z %.2f m; rotor diameter target 52 m; three root pivots are independent at 120-degree spacing.\n- Source-mesh inventory is in `parts.json`.\n- Previews: front, side, top and perspective in `previews/`.\n- Stage 1 saved separately as `wind_turbine_stage1.blend`; stage 2 saved as `wind_turbine_stage2.blend`.\n- Estimates: tower dimensions, wall thickness, nacelle shell thickness, internal access clearances and blade profile are not V52 manufacturing data. Reference files remain unavailable; see `references/reference_register.json`.\n- Not in this phase: drivetrain internals, generator internals, hydraulics, wiring, explosion/drive animations, GLB export/reimport.\n'''%(bpy.app.version_string,scene.name,len(bpy.data.objects),sum(o.type=='MESH' for o in bpy.data.objects),len(levels)-1,bpy.data.objects['Rotor_Pivot'].matrix_world.translation.z)
with open(os.path.join(OUT,'validation_stage2.md'),'w') as fp:fp.write(report)
# Keep the live Blender viewport framed on the full assembly.
for screen in bpy.data.screens:
  for area in screen.areas:
    if area.type=='VIEW_3D':
      reg=area.spaces.active.region_3d;reg.view_location=(0,0,40);reg.view_distance=110;reg.view_rotation=(Vector((-76,-92,73))-Vector((0,0,40))).to_track_quat('Z','Y')
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT,'wind_turbine_stage2.blend'))
print('STAGE2_DONE',len(bpy.data.objects),'objects')
