type Port={id:number;shape:string;originMm:number[];axisX:number[];axisY:number[];axisZ:number[];widthMm:number;heightMm:number;diameterMm:number;links:{elementId:number;connectorId:number}[]};
type Element={id:number;category:string;family:string;comments?:string;level?:string;flowM3h?:number|null;tag?:string;connectors:Port[];parameters?:{name:string;siValue?:number}[]};
export type NetworkModel={topology?:Element[];elements:Element[];equipment?:Element[]};
const sub=(a:number[],b:number[])=>a.map((v,i)=>v-b[i]);
const dot=(a:number[],b:number[])=>a.reduce((s,v,i)=>s+v*b[i],0);
const norm=(a:number[])=>Math.sqrt(dot(a,a));
const key=(i:number,p:number|string)=>i+':'+p;
const valid=(v:unknown):v is number=>typeof v==='number'&&Number.isFinite(v)&&v>=0;
export function analyzeNetwork(d:NetworkModel,tol:number,closed:Set<string>,approved:Set<string>){
 const E=new Map((d.topology??[]).map(e=>[e.id,e])),F=new Map(d.elements.map(e=>[e.id,e])),eq=new Map((d.equipment??[]).map(e=>[e.id,e]));
 const P=new Map<string,Port>(),owner=new Map<string,number>(),G=new Map<string,Map<string,{kind:string;lengthMm:number|null}>>();
 const candidates:{collar:number;port:number;duct:number;gapMm:number;positionMm:number;lengthMm:number;key:string}[]=[],warnings:string[]=[],splits=new Map<number,{t:number;k:string}[]>();
 const edge=(a:string,b:string,kind:string,lengthMm:number|null=null)=>{if(a===b)return;for(const [x,y] of [[a,b],[b,a]]){if(!G.has(x))G.set(x,new Map());G.get(x)!.set(y,{kind,lengthMm});}};
 for(const e of E.values())for(const c of e.connectors){const k=key(e.id,c.id);P.set(k,c);owner.set(k,e.id);}
 for(const [a,c] of P)for(const l of c.links){const b=key(l.elementId,l.connectorId);if(P.get(b)?.links.some(x=>key(x.elementId,x.connectorId)===a))edge(a,b,'physical',0);else warnings.push('Unverified link '+a+' → '+b);}
 for(const [i,f] of F){const cs=E.get(i)?.connectors??[],len=f.parameters?.find(p=>p.name==='Length')?.siValue;if(cs.length!==2||!f.family?.startsWith('Round Pipe')||!valid(len)||len>150)continue;
 const free=cs.filter(c=>!c.links.length);if(free.length!==1||!cs.some(c=>c.links.length))continue;const c=free[0],a=key(i,c.id),hits:typeof candidates=[];
 for(const [j,h] of F){if(h.family!=='Straight'||!f.comments||h.comments!==f.comments||h.level!==f.level)continue;const ports=E.get(j)?.connectors??[];if(ports.length!==2||ports.some(p=>p.shape!=='Rectangular'))continue;
 const [p,q]=ports;if(!p.axisX||!p.axisY||!c.axisZ)continue;const v=sub(q.originMm,p.originMm),L=norm(v);if(!L)continue;const u=v.map(x=>x/L),r=sub(c.originMm,p.originMm),t=dot(r,u),rad=c.diameterMm/2;
 for(const [ax,other,w,hgt] of [[p.axisX,p.axisY,p.widthMm,p.heightMm],[p.axisY,p.axisX,p.heightMm,p.widthMm]] as [number[],number[],number,number][]){const s=dot(r,ax),gap=Math.abs(Math.abs(s)-w/2);if(gap<=tol&&Math.abs(dot(c.axisZ,ax))>=.98&&dot(c.axisZ,ax)*s<0&&Math.abs(dot(r,other))+rad<=hgt/2+tol&&rad<=t&&t<=L-rad&&t>0&&t<L)hits.push({collar:i,port:c.id,duct:j,gapMm:gap,positionMm:t,lengthMm:L,key:i+':'+j});}}
 candidates.push(...hits);if(hits.length===1&&approved.has(hits[0].key)){const h=hits[0],k=key(h.duct,'virtual-'+i);owner.set(k,h.duct);if(!splits.has(h.duct))splits.set(h.duct,[]);splits.get(h.duct)!.push({t:h.positionMm,k});edge(a,k,'virtual',h.gapMm);}else if(hits.length)warnings.push('Collar '+i+': '+hits.length+' candidate(s), confirmation required');}
 for(const [i,e] of E){const ports=e.connectors.map(c=>key(i,c.id));if(eq.has(i)||e.category==='Air Terminals')continue;if(ports.length===2){const [a,b]=ports,L=norm(sub(P.get(a)!.originMm,P.get(b)!.originMm));if(splits.has(i)){const seq=[{t:0,k:a},...splits.get(i)!.sort((x,y)=>x.t-y.t),{t:L,k:b}];for(let j=1;j<seq.length;j++)edge(seq[j-1].k,seq[j].k,'ductSegment',seq[j].t-seq[j-1].t);}else edge(a,b,'component',F.get(i)?.family==='Straight'?L:null);}else if(ports.length>2&&(F.has(i)||e.category==='Duct Fittings')){const k=key(i,'junction');owner.set(k,i);for(const a of ports)edge(a,k,'junction');}else if(ports.length>2)warnings.push('Unsupported multiport '+i);}
 const endpoints=[...P].filter(([k,c])=>!c.links.length&&!eq.has(owner.get(k)!)&&E.get(owner.get(k)!)?.category!=='Air Terminals'&&![...(G.get(k)?.values()??[])].some(e=>e.kind==='virtual')).map(([k])=>k);
 const networks=[...eq].map(([i,e])=>{const roots=[...P.keys()].filter(k=>owner.get(k)===i&&G.get(k)?.size),issues:string[]=[],routes:{terminal:number;flowM3h:number;path:string[]}[]=[],segments:{from:string;to:string;kind:string;lengthMm:number|null;flowM3h:number|null}[]=[];
 const target=valid(e.flowM3h)?e.flowM3h:null;let total:number|null=null;
 if(roots.length!==1)issues.push('Ambiguous equipment ports');else{const root=roots[0],parent=new Map<string,string|null>([[root,null]]),order=[root],flows=new Map<string,number|null>();
 for(const a of order){if(a!==root&&eq.has(owner.get(a)!)){issues.push('Multiple equipment');continue;}for(const b of G.get(a)?.keys()??[]){if(b===parent.get(a))continue;if(parent.has(b)){issues.push('Cycle');continue;}parent.set(b,a);order.push(b);}}
 for(const a of [...order].reverse()){const children=[...(G.get(a)?.keys()??[])].filter(b=>parent.get(b)===a),el=E.get(owner.get(a)!)!;if(!children.length){if(el.category==='Air Terminals'&&valid(el.flowM3h)){flows.set(a,el.flowM3h);const path=[a];let z=a;while(parent.get(z)){z=parent.get(z)!;path.push(z);}routes.push({terminal:el.id,flowM3h:el.flowM3h,path:path.reverse()});}else if(endpoints.includes(a)&&closed.has(a))flows.set(a,0);else{flows.set(a,null);issues.push('Undefined endpoint '+a);}}else{const values=children.map(b=>flows.get(b));flows.set(a,values.every(valid)?(values as number[]).reduce((s,v)=>s+v,0):null);}}
 total=flows.get(root)??null;for(const a of order.slice(1)){const from=parent.get(a)!;segments.push({from,to:a,...G.get(from)!.get(a)!,flowM3h:issues.length?null:flows.get(a)??null});}}
 return {id:i,tag:e.tag||String(i),equipmentFlowM3h:target,networkFlowM3h:total,status:!issues.length&&target!==null&&total!==null&&Math.abs(target-total)<.01?'balanced':'pending',issues:[...new Set(issues)],routes,segments};});
 return {candidates,endpoints,warnings,networks,fabricationCount:F.size};
}
