// A single full-screen triangle. Each pixel casts a camera ray into the sphere.
export const vertex = `#version 300 es
precision highp float;
void main(){
 vec2 p=vec2((gl_VertexID<<1)&2, gl_VertexID&2);
 gl_Position=vec4(p*2.0-1.0,0,1);
}`;

export const skin = `#version 300 es
precision highp float;
uniform vec2 resolution;
uniform vec3 pose;
out vec4 outputColor;
const float TAU=6.2831853;
mat2 rotate(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}

vec3 localSpace(vec3 p){
 p.yz=rotate(-pose.y)*p.yz;
 p.xz=rotate(pose.x)*p.xz;
 p.xy=rotate(.56)*p.xy;
 p.yz=rotate(.28)*p.yz;
 p.xz=rotate(.3)*p.xz;
 return p;
}

float bell(float x,float width){
 float d=x/width;
 return exp(-d*d);
}
vec3 studio(vec3 r){
 float softbox=bell(r.y-.56,.055)*smoothstep(.2,.95,-r.x)+bell(r.y-.53,.32)*smoothstep(.3,.85,-r.x)*.45;
 float bar=bell(r.x-.84,.055)*smoothstep(.4,.95,r.z+.6);
 float blue=bell(r.y+.63,.16)*smoothstep(.14,.75,r.x-.25*r.z);
 float panel=smoothstep(.48,.8,r.y)*(.35+.65*smoothstep(-.65,.36,r.z));
 float edge=bell(dot(r,normalize(vec3(.64,-.51,.9)))+.3,.035);
 return vec3(.63,.99,1.)*softbox+vec3(.11,.8,1.)*bar+vec3(.065,.25,1.)*blue+vec3(.34,.84,1.)*panel+vec3(.16,.51,.82)*edge;
}

vec3 glass(vec3 color, vec3 ray, vec3 p, float layer){
 vec3 q=localSpace(p);
 float t=pose.z*.23;
 q.xz=rotate(.94*q.y+layer*.55)*q.xz;
 float u=atan(q.x,q.z);
 float v=q.y+.78*q.z*q.x+.085*q.z*sin(5.*q.y+t);
 float phi=TAU*(v*1.31+.045*sin(3.*u+.1*t)*(1.-q.y*q.y)+layer*.39);
 float stripe=abs(fract(phi/TAU+.5)-.5);
 float width=.326+.084*q.z+.042*q.x;
 float edge=width-stripe;
 float surface=cos(phi-.26)*.017+.011*smoothstep(.0,.065,edge);
 vec3 adjusted=p*(1.+surface);
 vec3 n=normalize(cross(dFdx(adjusted),dFdy(adjusted)));
 float face=clamp(dot(-ray,n),0.,1.);
 float fresnel=pow(1.-face,3.);
 vec3 reflected=reflect(ray,n);
 vec3 base=mix(vec3(.012,.11,.44),vec3(.015,.95,.79),smoothstep(-.84,.6,p.y-.27*p.x));
 float wave=cos(22.*phi+t);
 float rings=smoothstep(.63,.99,wave)*clamp(1.4-.28*fwidth(phi*22.),0.,1.);
 float thickness=.6+.37*cos(phi-.7);
 float light=dot(n,normalize(vec3(-.7,.92,.15)));
 vec3 shaded=base*(.11+.5*pow(max(0.,light),1.3)+.15*q.x+.105*rings)*thickness;
 shaded+=studio(reflected)*(.58+fresnel*1.1)*(.92+rings*.24);
 shaded+=base*pow(1.-face,2.3)*1.65;
 float shine=bell(dot(p,normalize(vec3(-.56,.52,.68)))-1.,.018);
 shaded+=vec3(.42,.82,1.)*shine*.48;
 float aa=clamp(.55*fwidth(edge),.002,.032);
 float ridge=.005+aa;
 shaded+=vec3(.66,.98,1.)*bell(edge-.009,ridge)*.016/ridge;
 shaded+=base*bell(edge-.08,.0025+aa)*.003/(.0025+aa);
 shaded+=base*bell(edge-.018,.034)*.73;
 float mask=smoothstep(-aa,aa,edge);
 return mix(color,shaded+color*.24,mask*.96);
}
vec3 core(vec3 p){
 vec3 q=localSpace(p);
 float u=atan(q.x,q.z);
 float v=q.y+.57*q.z*q.x;
 float row=v*60.;
 float line=abs(fract(row)-.5);
 float col=u*184./TAU+pose.z*.38;
 float pt=abs(fract(col)-.5);
 float k=clamp(1.4-max(fwidth(row),fwidth(col)),0.,1.);
 float dots=mix(.075,bell(line,.173)*bell(pt,.16),k);
 vec3 ink=mix(vec3(.09,.38,1.),vec3(.02,1.,.93),smoothstep(-.67,.6,p.y));
 return ink*(.053+.18*bell(line,.046)+dots*1.36+.43*pow(1.-clamp(p.z,0.,1.),2.));
}
void main(){
 vec2 uv=(2.*gl_FragCoord.xy-resolution.xy)/resolution.y;
 uv.y-=.035;
 vec3 eye=vec3(0,0,4.9);
 vec3 ray=normalize(vec3(uv,-3.8));
 float center=-dot(eye,ray);
 float d2=dot(eye,eye)-center*center;
 vec3 color=vec3(.002,.012,.04);
 if(d2>1.08){outputColor=vec4(0.);return;}
 vec3 closest=eye+ray*center;
 vec3 p=closest-ray*sqrt(max(0.,.80*.80-d2));
 vec3 rear=closest+ray*sqrt(max(0.,1.-d2));
 vec3 lining=localSpace(rear);
 float gap=cos(10.*(lining.y+.6*lining.z*lining.x));
 vec3 light=mix(vec3(.07,.24,1.),vec3(.06,.98,.91),smoothstep(-.7,.5,uv.y));
 color+=light*(.23+.17*gap)*smoothstep(.4,1.,d2);
 color=mix(color,core(p/.8),1.-smoothstep(.626,.642,d2));
 for(int i=0;i<2;i++){
   float layer=float(i);
   float radius=.885+layer*.115;
   float z2=radius*radius-d2;
   vec3 pos=(closest-ray*sqrt(max(z2,0.)))/radius;
   vec3 result=glass(color,ray,pos,layer);
   color=mix(color,result,smoothstep(0.,.005,z2));
 }
 float alpha=1.-smoothstep(.991,1.002,d2);
 color+=light*(.9*bell(d2-1.,.014)+.18*bell(d2-1.,.06));
 color=1.-exp(-color*1.36);
 outputColor=vec4(color,alpha);
}`;

// Nothing is read back from the GPU. If setup or restoration fails,
// the matching poster remains in the document.
export function createField(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "low-power",
  });
  if (!gl) return null;
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, skin],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      gl.deleteProgram(program);
      return null;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  const resolution = gl.getUniformLocation(program, "resolution");
  const pose = gl.getUniformLocation(program, "pose");
  return {
    resize() {
      const scale = Math.min(
        window.devicePixelRatio || 1,
        1.8,
        1024 / Math.max(1, canvas.clientWidth),
      );
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resolution, canvas.width, canvas.height);
    },
    draw(yaw: number, pitch: number, time: number) {
      gl.uniform3f(pose, yaw, pitch, time);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      gl.useProgram(null);
      gl.deleteProgram(program);
    },
  };
}
