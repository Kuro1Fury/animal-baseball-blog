// Shared with the stadium. Rest-space lengths use the old eye radius as one unit.
float fill_edge(float distance_px, float aa) {
	return 1.0-smoothstep(-aa,aa,distance_px);
}
vec3 portrait(vec3 base, vec2 coord, bool octo, vec4 eye_data, float lid, vec3 feelings, float variant) {
	float size_factor = octo ? 1.33 : 1.;
	float x = coord.x-1.;
	vec2 q = vec2(abs(x)-.097*size_factor, coord.y-(octo?.673:.773))/(.037*size_factor);
	float aa = clamp(max(fwidth(q.x),fwidth(q.y))*.59,.012,.33);
	if (abs(q.x)>2.7 || abs(q.y)>2.9) return base;
	float focus = eye_data.z;
	float effort = feelings.x;
	float smile = feelings.y;
	float surprise = feelings.z;
	vec3 ink = vec3(.010,.006,.011);
	// A single smooth split smile, replacing alias-prone baked strokes.
	if (!octo && q.y < -1.6) {
		vec2 m = vec2(abs(x),coord.y-.689)/.037;
		float u = min(m.x,.96);
		float mouth = length(vec2(m.x-u,m.y+(.115+.15*smile)*4.*u*(.96-u)-.10*smile*u));
		base = mix(base,vec3(.084,.034,.028),fill_edge(mouth-.056,aa));
	}
	vec2 cheek = (q-vec2(1.07,-1.10))*vec2(1.04,1.87);
	vec3 col = mix(base,vec3(1.,.225,.15),(.095+.35*smile)*exp(-dot(cheek,cheek)));
	if (abs(q.x)>1.55 || abs(q.y)>1.72) return col;
	vec2 p = q-eye_data.xy*vec2(sign(x)*.225,.19);
	p.x += focus*.08;
	float close_amount = max(lid,smile+effort);
	// Adjust the silhouette itself. No separate brow or outline.
	vec2 radii = mix(vec2(.643,.804),vec2(.556,.963),variant);
	radii *= 1.-.26*surprise;
	radii.y *= max(.05,(1.-close_amount)*(1.-.35*focus));
	vec2 e = vec2(p.x,p.y-focus*(.28*p.x-.10*p.x*p.x))/radii;
	float r = length(e);
	float edge = aa/radii.x;
	vec2 gleam = (e-vec2(-.28*sign(x),.48))*vec2(1.26,1.9);
	vec3 bean = ink+vec3(.044,.041,.040)*exp(-1.48*dot(gleam,gleam));
	vec3 oval = ink*.70+vec3(.018,.013,.011)*smoothstep(.1,.93,e.y);
	oval += vec3(.83,.765,.66)*exp(-22.*dot(gleam,gleam));
	float upper = variant*smoothstep(.2,.95,e.y)*exp(-36.*(r-1.)*(r-1.));
	col = mix(col,col*vec3(.92,.77,.73),upper);
	col = mix(col,mix(bean,oval,variant),fill_edge(r-1.,edge)*(1.-smoothstep(.72,.98,close_amount)));
	float t = min(abs(p.x),.61);
	float curve = mix(-.12+.36*t*t,.24-1.14*t*t,smile);
	float arc = length(vec2(abs(p.x)-t,p.y-curve));
	float force_line = length(vec2(max(abs(p.x)-.54,0.),abs(p.y)-.48*(p.x+.53)));
	return mix(col,ink,fill_edge(mix(arc,force_line,effort)-.105,aa)*smoothstep(.48,.95,close_amount));
}
