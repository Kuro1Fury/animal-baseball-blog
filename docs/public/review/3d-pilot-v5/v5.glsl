// Rest-space face projection, linear color. One unit is an iris radius.
float fill_edge(float d, float aa) {
	return 1.0-smoothstep(-aa,aa,d);
}
vec3 portrait(vec3 base, vec2 coord, bool octo, vec4 look, float blink) {
	float scale = octo ? 1.33 : 1.0;
	float x = coord.x-1.0;
	vec2 q = vec2(abs(x)-.097*scale,coord.y-(octo?.673:.773))/(.037*scale);
	float aa = clamp(fwidth(q.y)*.62,.018,.28);
	if (abs(q.x)>2.65 || abs(q.y)>2.45) return base;
	float side = sign(x);
	vec3 ink = vec3(.025,.009,.014);
	vec3 cream = vec3(1.,.884,.643);
	float focus = look.z;
	float mood = look.w;
	float smile = float(mood==3.);
	float effort = float(mood==2.);
	float shock = float(mood==4.);
	vec2 cheek = (q-vec2(1.23,-1.38))*vec2(.92,1.8);
	vec3 col = mix(base,vec3(1.,.206,.122),(.22+.51*smile)*exp(-dot(cheek,cheek)));
	vec2 p = q*vec2(side,1.);
	vec2 gaze = look.xy*vec2(.24,.21)-vec2(side*.085*focus,0.);
	float open_eye = 1.-max(blink,max(smile,effort));
	float y = (p.y-.15*focus*q.x)/max(.055,open_eye*(1.-.26*focus));
	float rim = length(vec2(p.x,y*.83))-(1.02+.09*shock);
	float iris = length((vec2(p.x,y)-gaze)*vec2(1.,.84));
	vec3 amber = mix(vec3(.035,.011,.012),vec3(.53,.169,.038),smoothstep(.03,.92,-y));
	vec3 eye = mix(cream,amber,fill_edge(iris-.89+.075*focus,aa));
	eye = mix(eye,vec3(.016,.006,.01),fill_edge(iris-.68+.055*focus,aa));
	eye = mix(eye,ink,1.-fill_edge(rim+.105+.10*smoothstep(.2,.9,y),aa));
	// Use an inner mask so the upper eyelid encloses both reflections.
	vec2 h = vec2(p.x,y)-gaze*.5;
	float glint = min(length(h-vec2(-.29,.39))-.243,length(h-vec2(.285,-.225))-.102);
	if (shock>.5) {
		float radius = length(h);
		float curl = cos(11.6*radius-atan(h.y,h.x+.0001));
		eye = mix(cream,ink,max(smoothstep(.77,.89,radius),max(fill_edge(radius-.13,aa),smoothstep(-.05,.43,curl))));
	} else {
		eye = mix(eye,vec3(1.,.937,.795),fill_edge(glint,aa+.025)*fill_edge(rim+.10,aa));
	}
	col = mix(col,eye,fill_edge(rim,aa)*smoothstep(.03,.24,open_eye));
	float curve = mix(-.19+.21*q.x*q.x,.32-.61*q.x*q.x,smile);
	float arc = length(vec2(max(abs(q.x)-.85,0.),q.y-curve));
	float angle_eye = length(vec2(max(abs(q.x)-.76,0.),abs(q.y)-.53*(q.x+.76)));
	col = mix(col,ink,fill_edge(mix(arc,angle_eye,effort)-.148,aa)*(1.-open_eye));
	float brow = q.y-(1.53+.19*shock-.28*focus-.26*effort-.16*q.x*q.x+(.38*focus+.31*effort-.12)*q.x);
	return mix(col,ink,fill_edge(length(vec2(max(abs(q.x)-.66,0.),brow))-.112,aa));
}
