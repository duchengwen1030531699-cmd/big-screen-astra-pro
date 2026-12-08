"""Vestas V52-inspired stage-1 white blockout. Units: metres; Z up; rotor axis X.
Verified task inputs: 52 m rotor diameter, 55 m hub height, 850 kW class.
All other dimensions are explicitly estimated, not OEM manufacturing data.
Run in Blender 5.x with: exec(compile(open(path).read(), path, 'exec'))
"""
import bpy, math, json, os
from mathutils import Vector

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
OUT = os.path.join(ROOT, 'output')
PRE = os.path.join(OUT, 'previews')
os.makedirs(PRE, exist_ok=True)
# Preserve the previous shop model as its own file before switching this live scene.
# It was already saved to artifacts/cartoon_shop_house.blend.
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
for c in list(bpy.data.collections):
    if c.name != 'Collection': bpy.data.collections.remove(c)
scene = bpy.context.scene
scene.name = 'V52_Stage1_Whiteblock'
scene.unit_settings.system = 'METRIC'; scene.unit_settings.scale_length = 1.0
scene.render.engine = 'BLENDER_EEVEE'
scene.render.resolution_x = 900; scene.render.resolution_y = 1200; scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = 'PNG'; scene.render.film_transparent = False
scene.world.color = (.22,.22,.22)

# Collections encode assembly stages and keep objects editable.
col_root = bpy.data.collections.new('WT_ROOT'); scene.collection.children.link(col_root)
COLS={}
for name in ['Foundation','Tower','Yaw_System','Nacelle_Exterior','Rotor','Presentation']:
    c=bpy.data.collections.new(name); col_root.children.link(c); COLS[name]=c

def move_to(obj, collection):
    for c in list(obj.users_collection): c.objects.unlink(obj)
    COLS[collection].objects.link(obj)

def parent_keep_world(obj, parent):
    bpy.context.view_layer.update()
    obj.parent=parent
    bpy.context.view_layer.update()
    obj.matrix_parent_inverse=parent.matrix_world.inverted()
    bpy.context.view_layer.update()

def material(name, color):
    m=bpy.data.materials.new(name); m.diffuse_color=(*color,1); m.use_nodes=True
    bs=next(n for n in m.node_tree.nodes if n.bl_idname=='ShaderNodeBsdfPrincipled')
    bs.inputs['Base Color'].default_value=(*color,1); bs.inputs['Roughness'].default_value=.68
    return m
WHITE=material('Prototype White',(.60,.63,.66)); CONCRETE=material('Foundation Grey',(.32,.35,.38)); GLASS=material('Nacelle Window Tint',(.18,.23,.26))

def empty(name, loc, parent=None, coll='Yaw_System'):
    o=bpy.data.objects.new(name,None); COLS[coll].objects.link(o); o.empty_display_type='ARROWS'; o.empty_display_size=1.2; o.location=loc
    if parent:
        parent_keep_world(o,parent)
    return o

def cube(name, loc, dims, coll, mat=WHITE, bevel=0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc); o=bpy.context.object; o.name=name; o.dimensions=dims
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if mat:o.data.materials.append(mat)
    if bevel:
        b=o.modifiers.new('Small edge radius (estimated)','BEVEL');b.width=bevel;b.segments=2;o.modifiers.new('Weighted normals','WEIGHTED_NORMAL')
    move_to(o,coll);return o

def cylinder(name, loc, radius, depth, coll, mat=WHITE, vertices=48, axis='Z'):
    bpy.ops.mesh.primitive_cylinder_add(vertices=vertices, radius=radius, depth=depth, location=loc)
    o=bpy.context.object;o.name=name
    if axis=='X':o.rotation_euler[1]=math.pi/2
    if axis=='Y':o.rotation_euler[0]=math.pi/2
    if mat:o.data.materials.append(mat)
    b=o.modifiers.new('Edge break (estimated)','BEVEL');b.width=.025;b.segments=2;o.modifiers.new('Weighted normals','WEIGHTED_NORMAL')
    move_to(o,coll);return o

def mesh_obj(name, verts, faces, coll, mat=WHITE):
    me=bpy.data.meshes.new(name+'_Mesh');me.from_pydata(verts,[],faces);me.materials.append(mat);me.update()
    o=bpy.data.objects.new(name,me);COLS[coll].objects.link(o);return o

# Master assembly and axial pivot. X points from rotor toward nacelle rear.
wt=empty('WT_ROOT',(0,0,0),None,'Yaw_System')
foundation=empty('Foundation',(0,0,0),wt,'Foundation')
tower_root=empty('Tower',(0,0,0),wt,'Tower')
yaw=empty('Nacelle_Yaw_Pivot',(0,0,55),wt,'Yaw_System')
rotor=empty('Rotor_Pivot',(-4.65,0,55),yaw,'Rotor')
# Foundation and tower: height 55 m to rotor centre; tower dimensions are estimates.
cylinder('Foundation_Pad',(0,0,-.45),3.15,.9,'Foundation',CONCRETE)
# Hollow conical tower shell, 8 frustum courses; lower/upper radii and 32 mm wall estimated.
levels=[(0,2.05), (7,1.78),(14,1.53),(21,1.34),(28,1.18),(35,1.04),(42,.93),(49,.84),(54.2,.78)]
thick=.032; N=64; verts=[]
for z,r in levels:
    verts += [(r*math.cos(2*math.pi*i/N),r*math.sin(2*math.pi*i/N),z) for i in range(N)]
for z,r in levels:
    ri=max(.1,r-thick); verts += [(ri*math.cos(2*math.pi*i/N),ri*math.sin(2*math.pi*i/N),z) for i in range(N)]
faces=[]; L=len(levels)
for k in range(L-1):
  for i in range(N):
    j=(i+1)%N; faces += [(k*N+i,k*N+j,(k+1)*N+j,(k+1)*N+i),((L+k)*N+j,(L+k)*N+i,(L+k+1)*N+i,(L+k+1)*N+j)]
for i in range(N):
 j=(i+1)%N;faces += [(i,(L)*N+i,(L)*N+j,j),((L-1)*N+i,(L-1)*N+j,(2*L-1)*N+j,(2*L-1)*N+i)]
tower=mesh_obj('Tower_Shell_Hollow_Estimated',verts,faces,'Tower',WHITE);tower.parent=tower_root
for i,(z,r) in enumerate(levels):
    if i in (0,2,4,6,8):
        cylinder('Tower_Flange_%02d'%i,(0,0,z),r+.09,.16,'Tower',CONCRETE,64)
# Access door and internal service ladder/platform are stage-1 visual placeholders.
cube('Tower_Access_Door',(0,-1.96,1.35),(.9,.18,1.8),'Tower',GLASS,.06)
for z in [8,18,28,38,48,53.7]:
    bpy.ops.mesh.primitive_torus_add(major_radius=max(.82,1.78-z*.018),minor_radius=.025,major_segments=64,minor_segments=8,location=(0,0,z))
    o=bpy.context.object;o.name='Tower_Internal_Service_Platform_%02d'%int(z);o.data.materials.append(CONCRETE);move_to(o,'Tower')
# Nacelle yaw bearing ring at tower crown (estimated dimensions).
cylinder('Yaw_Bearing_Outer_Ring',(0,0,54.75),1.48,.32,'Yaw_System',CONCRETE,64)
cylinder('Yaw_Bearing_Inner_Ring',(0,0,54.80),1.12,.36,'Yaw_System',WHITE,64)
# Nacelle blockout: long axis X, forward (rotor) is negative X.
nac=cube('Nacelle_Main_Envelope',(1.25,0,56.45),(10.2,3.35,3.0),'Nacelle_Exterior',WHITE,.25);parent_keep_world(nac,yaw)
nose=cube('Nacelle_Front_Cowl',(-3.7,0,56.55),(2.0,2.8,2.5),'Nacelle_Exterior',WHITE,.30);parent_keep_world(nose,yaw)
# Removable cover panels represented separately, left/right and roof.
for y,tag in [(-1.78,'Port'),(1.78,'Starboard')]:
    p=cube('Nacelle_Removable_Side_Cover_'+tag,(1.15,y,56.55),(8.7,.12,2.45),'Nacelle_Exterior',WHITE,.12);parent_keep_world(p,yaw)
p=cube('Nacelle_Removable_Roof_Cover',(1.1,0,58.05),(8.5,3.4,.16),'Nacelle_Exterior',WHITE,.07);parent_keep_world(p,yaw)
# Rotor hub and spinner at 55 m hub centre; simplified stage-1 fairings.
hub_body=cylinder('Hub_Main_Body',(-4.65,0,55),1.65,2.35,'Rotor',WHITE,64,'X');parent_keep_world(hub_body,rotor)
# spinner cone points upwind (negative X)
bpy.ops.mesh.primitive_cone_add(vertices=48, radius1=1.55, radius2=.12, depth=2.0, location=(-6.82,0,55), rotation=(0,-math.pi/2,0))
spinner=bpy.context.object;spinner.name='Hub_Spinner_Envelope';spinner.data.materials.append(WHITE);move_to(spinner,'Rotor');parent_keep_world(spinner,rotor)
# Three independent pitch pivots and tapered/twisted NACA-like loft blades.
# Blade sections are estimated; airfoil uses symmetric NACA 0012 thickness distribution.
sections=[(1.55,3.20,.18,14),(3.0,3.15,.17,13),(6,2.95,.15,10),(10,2.55,.13,7),(15,2.0,.11,4),(20,1.35,.095,1),(24,0.78,.08,-1),(26,0.20,.07,-2)]
angles=[0,2*math.pi/3,4*math.pi/3]
pitch_pivots=[]
for bi,rot in enumerate(angles):
    # Local blade extends +Y, then pivot rotates about rotor X axis to 120 degree spacing.
    pitch=empty('Blade_%d_Pitch_Pivot'%(bi+1),(-4.65,0,55),rotor,'Rotor');pitch.rotation_euler[0]=rot;pitch_pivots.append(pitch)
    M=24; v=[]
    for r,chord,tc,twist in sections:
      for j in range(M):
        th=2*math.pi*j/M; xc=(1-math.cos(th))/2
        yt=5*tc*chord*(.2969*math.sqrt(max(xc,1e-5))-.1260*xc-.3516*xc**2+.2843*xc**3-.1015*xc**4)
        xx=(xc-.25)*chord; zz=(yt if j<=M//2 else -yt)
        # Chord lies in the rotor plane (local Z); airfoil thickness is axial (local X).
        a=math.radians(twist);xr=zz*math.cos(a)+xx*math.sin(a);zr=-zz*math.sin(a)+xx*math.cos(a)
        v.append((xr,r,zr))
    f=[]
    for si in range(len(sections)-1):
      for j in range(M):
        a=si*M+j;b=si*M+(j+1)%M;c=(si+1)*M+(j+1)%M;d=(si+1)*M+j;f.append((a,b,c,d))
    f += [tuple(range(M-1,-1,-1)),tuple((len(sections)-1)*M+j for j in range(M))]
    blade=mesh_obj('Rotor_Blade_%d_Airfoil_Loft_Estimated'%(bi+1),v,f,'Rotor',WHITE);blade.parent=pitch
    # simple separate root sleeve to make assembly boundary visible
    root=cylinder('Blade_%d_Root_Bearing_Sleeve'%(bi+1),(-4.65,0,55+2.0),.72,1.0,'Rotor',CONCRETE,48,'Y');parent_keep_world(root,pitch)
# presentation ground disk
cylinder('Display_Ground',(0,0,-1.12),4.6,.16,'Presentation',CONCRETE,96)
# white model presentation lighting; camera rendered per orthographic view.
world=scene.world;world.use_nodes=True;world.node_tree.nodes['Background'].inputs['Color'].default_value=(.52,.56,.60,1);world.node_tree.nodes['Background'].inputs['Strength'].default_value=.48
scene.view_settings.view_transform='Standard';scene.view_settings.look='Medium High Contrast';scene.view_settings.exposure=-.1

def aim(obj, target): obj.rotation_euler=(Vector(target)-obj.location).to_track_quat('-Z','Y').to_euler()
def render_view(name, loc, target, scale):
    bpy.ops.object.camera_add(location=loc);cam=bpy.context.object;cam.name='Camera_'+name;cam.data.type='ORTHO';cam.data.ortho_scale=scale;aim(cam,target);move_to(cam,'Presentation');scene.camera=cam
    scene.render.filepath=os.path.join(PRE,name+'.png');bpy.ops.render.render(write_still=True);bpy.data.objects.remove(cam,do_unlink=True)
# lights are recreated when rerunning.
for o in list(bpy.data.objects):
    if o.type=='LIGHT': bpy.data.objects.remove(o,do_unlink=True)
bpy.ops.object.light_add(type='AREA',location=(35,-45,70));key=bpy.context.object;key.name='Key_Area';key.data.energy=8500;key.data.shape='DISK';key.data.size=30;move_to(key,'Presentation')
bpy.ops.object.light_add(type='AREA',location=(-35,-15,42));fill=bpy.context.object;fill.name='Fill_Area';fill.data.energy=4000;fill.data.size=26;move_to(fill,'Presentation')
bpy.ops.object.light_add(type='AREA',location=(5,35,65));rim=bpy.context.object;rim.name='Rim_Area';rim.data.energy=6000;rim.data.size=24;move_to(rim,'Presentation')
# Render required front, side, top and perspective previews.
render_view('front',(-95,0,41),(0,0,41),92)
render_view('side',(0,-95,41),(0,0,41),92)
render_view('top',(0,0,115),(0,0,26),72)
render_view('perspective',(-76,-92,73),(0,0,40),100)
# parts and dimensional basis, explicitly separating verified from estimated values.
parts=[]
# Bind support geometry into the declared assembly roots while preserving world placement.
for o in list(COLS['Foundation'].objects):
    if o.name!='Foundation' and o.parent is None: parent_keep_world(o,foundation)
for o in list(COLS['Tower'].objects):
    if o.name!='Tower' and o.parent is None: parent_keep_world(o,tower_root)
for o in list(COLS['Yaw_System'].objects):
    if o.name.startswith('Yaw_Bearing_') and o.parent is None: parent_keep_world(o,tower_root)
for o in sorted(bpy.data.objects,key=lambda x:x.name):
    if o.type in {'MESH','EMPTY'} and o.name not in {'WT_ROOT'}:
        parts.append({'id':o.name,'name_zh':o.name,'object_type':o.type,'parent':o.parent.name if o.parent else None,'collection':[c.name for c in o.users_collection],'source':'estimated_geometry_from_v52_reference_brief','estimated':True})
params={
 'model':'Vestas V52-850 kW reference, stage 1 white blockout','units':'m','axes':{'up':'+Z','rotor_axis':'+/-X','nacelle_rear':'+X','rotor_front':'-X'},
 'parameters':[
  {'name':'rated_power','value':850,'unit':'kW','status':'reference_model_class_from_user_brief'},
  {'name':'rotor_diameter','value':52,'unit':'m','status':'provided_in_AGENTS.md'},
  {'name':'hub_height','value':55,'unit':'m','status':'provided_in_AGENTS.md'},
  {'name':'tower_height_to_rotor_axis','value':55,'unit':'m','status':'estimated_alignment_to_hub_height'},
  {'name':'tower_base_diameter','value':4.10,'unit':'m','status':'estimated'},
  {'name':'tower_top_diameter','value':1.56,'unit':'m','status':'estimated'},
  {'name':'tower_wall_thickness','value':0.032,'unit':'m','status':'estimated'},
  {'name':'nacelle_envelope','value':[10.2,3.35,3.0],'unit':'m','status':'estimated'},
  {'name':'blade_count','value':3,'unit':'count','status':'reference_model_class'},
  {'name':'blade_pitch_angles','value':[0,120,240],'unit':'deg','status':'assembly_requirement'},
  {'name':'blade_sections','value':sections,'unit':'m/chord/thickness_ratio/twist_deg','status':'estimated_airfoil_loft'}]}
with open(os.path.join(OUT,'v52_stage1_parameters.json'),'w') as fp: json.dump(params,fp,indent=2)
with open(os.path.join(OUT,'parts.json'),'w') as fp: json.dump({'coordinate_system':'Blender world: metres, Z up; rotor axis X. GLTF export converts to Y up.','parts':parts},fp,indent=2)
reference_register={
 'local_references_found':False,
 'retrieval_note':'No project references/ directory or reference image/document files were present. Reference URLs were attempted but could not be loaded from this environment.',
 'v52_prototype_sources':[
  {'url':'https://manuals.plus/m/2ca29fb2c8c374a2cc4b6256619864fb728b1e183de8336fb87ee2228703bc47','type':'V52 product manual mirror','status':'not_retrieved'},
  {'url':'https://media.mwps.world/static/2020/10/vestas-v52-productbrochurev52_uk.pdf','type':'V52 brochure PDF mirror','status':'not_retrieved'},
  {'url':'https://en.wind-turbine-models.com/turbines/71-vestas-v52','type':'V52 specifications and exterior','status':'not_retrieved'},
  {'url':'https://www.scribd.com/document/524089466/v52','type':'V52 technical specification scan','status':'not_retrieved'},
  {'url':'https://www.kaptery.com/files/galleries2/0063/v52-850%2Bkw%2Bnacelle%2Blayout%2Boil%2B%26%2Bwater%2Bcoolers%2Banemometer%2Bhub.jpg','type':'claimed V52 nacelle layout; direct image unverified','status':'not_retrieved'}],
 'generic_mechanical_references':[
  {'url':'https://www.energy.gov/documents/wvchapter2windpowerintheunitedstatespdf-0#page=41','type':'DOE wind turbine cross-section','status':'not_retrieved'},
  {'url':'https://www.nist.gov/system/files/documents/iaao/5Wiedenhoefer.pdf#page=5','type':'NIST wind turbine cross-section','status':'not_retrieved'},
  {'url':'https://www.stle.org/images/pdf/STLE_ORG/TF/2015/windturbine/Wind_Turbine_Lubrication_TFC_2015__Brazen.pdf#page=23','type':'NREL drivetrain overview via STLE','status':'not_retrieved'},
  {'url':'https://patents.google.com/patent/WO2024193776A1/en','type':'generic gearbox patent figures','status':'not_retrieved'}]}
with open(os.path.join(OUT,'references','reference_register.json'),'w') as fp: json.dump(reference_register,fp,indent=2)
# Compute scene inventory and spatial bounds after hierarchy transforms.
bpy.context.view_layer.update()
mesh_objects=[o for o in bpy.data.objects if o.type=='MESH']
triangles=0; vertices=0
for o in mesh_objects:
    me=o.data;me.calc_loop_triangles();triangles+=len(me.loop_triangles);vertices+=len(me.vertices)
hub_z=bpy.data.objects['Rotor_Pivot'].matrix_world.translation.z
blade_points=[]
for o in mesh_objects:
    if o.name.startswith('Rotor_Blade_'):
        blade_points.extend(o.matrix_world @ v.co for v in o.data.vertices)
rotor_radius=max(math.sqrt(p.y*p.y+(p.z-hub_z)**2) for p in blade_points)
measured_rotor_diameter=2*rotor_radius
report='''# V52 Stage 1 validation\n\n- Blender: %s\n- Status: executed in the connected Blender scene; stage-1 white blockout saved.\n- Reference class: Vestas V52, 850 kW (brief).\n- Verified task inputs: rotor diameter 52 m; hub height 55 m.\n- Geometry check: blade loft radial envelope %.2f m diameter; hub pivot world Z %.2f m.\n- Estimated geometry: tower radii/wall, nacelle envelope, blade airfoil stations/twist, flange and foundation details. Not OEM manufacturing data.\n- Coordinates: metres; Z up; rotor shaft axis X; rotor front -X; nacelle rear +X.\n- Scene objects: %d; mesh objects: %d; mesh vertices: %d; source-mesh triangles (before modifier evaluation): %d.\n- Assembly roots: WT_ROOT > Tower/Foundation/Yaw_System; Nacelle_Yaw_Pivot > Rotor_Pivot > three blade pitch pivots.\n- Render evidence: front, side, top, perspective PNGs in `previews/`.\n- Reference limitation: no local references directory or included reference images/documents were found; internet links failed to load in this environment. Only values stated in AGENTS.md are treated as provided; all other geometry remains estimated.\n- Scope: stage 1 proportions and white blockout only. Internal drivetrain, detailed tower access hardware, PBR art pass, explosion/drive animations and GLB reimport validation are not yet performed.\n'''%(bpy.app.version_string,measured_rotor_diameter,hub_z,len(bpy.data.objects),len(mesh_objects),vertices,triangles)
with open(os.path.join(OUT,'validation_stage1.md'),'w') as fp: fp.write(report)
# Save Blender scene to stage-specific deliverable.
bpy.context.view_layer.objects.active=wt;wt.select_set(True)
# Set a useful live viewport orientation for the next Blender session.
from mathutils import Quaternion
for screen in bpy.data.screens:
    for area in screen.areas:
        if area.type=='VIEW_3D':
            reg=area.spaces.active.region_3d;reg.view_location=(0,0,40);reg.view_distance=110
            reg.view_rotation=(Vector((76,-92,73))-Vector((0,0,40))).to_track_quat('Z','Y')
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT,'wind_turbine_stage1.blend'))
print('STAGE1_DONE',len(bpy.data.objects), 'objects; previews:',PRE)
