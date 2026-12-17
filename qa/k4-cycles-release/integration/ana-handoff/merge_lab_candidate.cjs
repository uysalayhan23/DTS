'use strict';
// Developer-only exact LAB overlay. Never checks out, commits or updates a ref.
// Git objects/index are used only to construct a candidate tree.
const same=(a,b)=>a?.sha===b?.sha&&a?.mode===b?.mode&&a?.type===b?.type;
const allowed=p=>/^(dist\/tutorial-labs-|dist\/lab-k4\/index\.html$|tests\/tutorial-labs-|qa\/k4-cycles-release\/quality-candidate\/)/.test(p);
function plan(manifest,base,source,target){
 const map=x=>new Map(x.map(e=>[e.path,e])),b=map(base),s=map(source),t=map(target);
 if(b.size!==base.length||s.size!==source.length||t.size!==target.length)throw Error('Duplicate path');
 const declared=new Map(manifest.scope.map(e=>[e.path,e]));
 if(declared.size!==manifest.scope.length||manifest.schema!=='dts-lab-k4-final-delta-v1')throw Error('Invalid manifest');
 const actual=[...new Set([...b.keys(),...s.keys()])].filter(p=>!same(b.get(p),s.get(p)));
 if(actual.length!==declared.size||actual.some(p=>!declared.has(p)))throw Error('Source delta mismatch');
 const changes=[],already=[],conflicts=[];
 for(const p of actual.sort()){
  const row=declared.get(p),before=b.get(p),after=s.get(p),live=t.get(p);
  if(!allowed(p)||!after||after.type!=='blob'||!same(row.before,before)||!same(row.after,after)||row.after.path!==p||(row.before&&row.before.path!==p))throw Error('Invalid source path or blob: '+p);
  if(same(live,after)){already.push(p);continue;}
  if(!same(live,before)){conflicts.push(p);continue;}
  // Do not permit file/directory collisions with other product paths.
  if([...t.keys()].some(q=>q!==p&&(q.startsWith(p+'/')||p.startsWith(q+'/')))){conflicts.push(p);continue;}
  changes.push(after);
 }
 if(conflicts.length)return {status:'BLOCKED',conflicts,changes:[],already};
 const expected=new Map(t);for(const x of changes)expected.set(x.path,x);
 return {status:'REVIEW',conflicts,changes,already,expected:[...expected.values()].sort((a,b)=>a.path<b.path?-1:a.path>b.path?1:0)};
}
function verifyTree(expected,actual){
 const e=new Map(expected.map(x=>[x.path,x])),a=new Map(actual.map(x=>[x.path,x]));
 if(e.size!==expected.length||a.size!==actual.length||e.size!==a.size)throw Error('Tree size mismatch');
 for(const [p,v] of e)if(!same(v,a.get(p)))throw Error('Tree mismatch: '+p);
 return true;
}
function cli(){
 const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),cp=require('node:child_process');
 const args=process.argv.slice(2);
 if(args.length!==2||!(/^[0-9a-f]{40}$/.test(args[1])))throw Error('Usage: node merge_lab_candidate.cjs manifest.json EXACT_TARGET_COMMIT');
 const manifest=JSON.parse(fs.readFileSync(args[0],'utf8')),target=args[1];
 const git=(a,env=process.env)=>cp.execFileSync('git',a,{encoding:'utf8',maxBuffer:64*1024*1024,env});
 const tree=id=>git(['ls-tree','-r','-z',id]).split('\0').filter(Boolean).map(line=>{
  const i=line.indexOf('\t'),[mode,type,sha]=line.slice(0,i).split(' ');return {path:line.slice(i+1),mode,type,sha};
 });
 const resolve=id=>git(['rev-parse',id+'^{tree}']).trim();
 if(resolve(manifest.baseCommit)!==manifest.baseTree||resolve(manifest.sourceCommit)!==manifest.sourceTree)throw Error('Pinned commit/tree mismatch');
 const result=plan(manifest,tree(manifest.baseTree),tree(manifest.sourceTree),tree(target));
 if(result.status==='BLOCKED'){console.log(JSON.stringify(result,null,2));process.exitCode=2;return;}
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'dts-lab-overlay-')),env={...process.env,GIT_INDEX_FILE:path.join(dir,'index')};
 try{
  git(['read-tree',target],env);
  for(const e of result.changes)git(['update-index','--add','--cacheinfo',e.mode,e.sha,e.path],env);
  const merged=git(['write-tree'],env).trim();
  verifyTree(result.expected,tree(merged));
  console.log(JSON.stringify({status:'REVIEW',target,tree:merged,applied:result.changes.length,already:result.already.length,files:result.expected.length,fullRegression:'NOT_RUN',windowsEdge:'NOT_RUN',package:'NOT_RUN',publication:'NOT_RUN'},null,2));
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
}
if(typeof module==='object'&&module.exports){module.exports={plan,verifyTree};if(require.main===module)cli();}
