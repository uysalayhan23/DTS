/* Run in a real browser with exact production source passed as a string. No browser dependency in the product. */
function runNativeBindingRecovery(source){
  let checks=0;const eq=(a,b)=>{checks++;if(!Object.is(a,b))throw Error('Expected '+String(b)+' got '+String(a));};
  const begin=source.indexOf('function guardPersistent('),end=source.indexOf('for(const id of ["module-task-kind"',begin),code=source.slice(begin,end);
  const fixture=()=>{const host=document.createElement('div'),nodes=new Map(),calls=[];document.body.append(host);const fresh=id=>{const n=document.createElement('button');host.append(n);nodes.set(id,n);return n};for(const id of ['first','second'])fresh(id).onclick=()=>calls.push(id);
    const api=new Function('by','const clearFireEvidence={};function resetProject(){};let renderFrame=null;'+code+';guardPersistent("first","onclick");guardPersistent("second","onclick");return {recover:()=>guardPersistent.recover(()=>true),intact:()=>guardPersistent.intact()}')(id=>nodes.get(id));return {...api,fresh,calls,host}};
  const tests=[
    ()=>{const x=fixture();try{const first=x.fresh('first'),second=x.fresh('second');let staged;Object.defineProperty(second,'onclick',{get(){return null},set(){staged=first.onclick;throw Error('install')}});eq(x.recover(),false);eq(first.onclick,null);staged.call(first);eq(x.calls.length,0);x.fresh('second');eq(x.recover(),true);eq(x.intact(),true);staged.call(first);eq(x.calls.length,0);first.click();eq(x.calls.join(','),'first')}finally{x.host.remove()}},
    ()=>{const x=fixture();try{const first=x.fresh('first'),second=x.fresh('second'),foreign=()=>{};Object.defineProperty(second,'onclick',{get(){return null},set(){first.onclick=foreign;throw Error('install')}});eq(x.recover(),false);eq(first.onclick,foreign);eq(x.calls.length,0)}finally{x.host.remove()}},
    ()=>{const x=fixture();try{const first=x.fresh('first'),second=x.fresh('second');let reads=0,writes=0;Object.defineProperty(second,'onclick',{get(){return null},set(){Object.defineProperty(first,'onclick',{get(){reads++;return null},set(){writes++}});throw Error('install')}});eq(x.recover(),false);eq(reads,0);eq(writes,0)}finally{x.host.remove()}}
  ];let passed=0;const failures=[];for(let i=0;i<tests.length;i++)try{tests[i]();passed++}catch(e){failures.push({index:i,error:String(e)})}return {passed,total:tests.length,checks,failures};
}
