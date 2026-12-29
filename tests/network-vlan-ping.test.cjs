const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const s=fs.readFileSync('dist/network-workshop.js','utf8'),ctx=vm.createContext({});
for(const [a,b] of [['function portChoices','function preferredPort'],['function parseVlanSet','function vlanColor'],['function linkVlanEndpoint','function linkVlanCompatibility'],['function validIp','const terminals=']]){
 const start=s.indexOf(a),end=s.indexOf(b,start);assert.ok(start>=0&&end>start);vm.runInContext(s.slice(start,end),ctx);
}
const pc=(id,ip,gateway='')=>({id,name:id,kind:'pc',ip,mask:'255.255.255.0',gateway,ipMode:'static'});
const sw={id:'s',name:'s',kind:'switch',ports:8,managementVlan:1,ip:'192.168.1.2',mask:'255.255.255.0'};
const router={id:'r',name:'r',kind:'router',ports:2,ip:'192.168.1.1',mask:'255.255.255.0',vlanInterfaces:'10,192.168.10.1,255.255.255.0,LAN1\n20,192.168.20.1,255.255.255.0,LAN1'};
const access=(a,b,v)=>({a,b,bMode:'access',bVlan:String(v),bPort:'Gi0/1'});
const trunk=(a,b,allowed='10,20',native='1')=>({a,b,aMode:'trunk',aAllowedVlans:allowed,aNativeVlan:native,aPort:'Gi0/2',bPort:'LAN1'});
const ping=(d,l,a,b)=>ctx.networkPing(d,l,a,b).ok;
test('inter-VLAN routing requires tagged router interfaces, separate subnets and return gateways',()=>{
 const a=pc('a','192.168.10.10','192.168.10.1'),b=pc('b','192.168.20.20','192.168.20.1');
 const links=[access('a','s',10),access('b','s',20),trunk('s','r')],d=[a,b,sw,router];
 assert.equal(ping(d,links,'a',b.ip),true);
 assert.equal(ping(d,links,'b',a.ip),true);
 assert.equal(ping([a,b,sw],links.slice(0,2),'a',b.ip),false);
 assert.equal(ping([a,{...b,gateway:''},sw,router],links,'a',b.ip),false);
 assert.equal(ping(d,[...links.slice(0,2),trunk('s','r','10')],'a',b.ip),false);
 assert.equal(ping([a,{...b,ip:'192.168.10.20'},sw,router],links,'a','192.168.10.20'),false);
});
test('native VLAN carries untagged frames and trunk allowed list still applies',()=>{
 const a=pc('a','192.168.1.10'),b=pc('b','192.168.1.11'),t={a:'s',b:'t',aMode:'trunk',bMode:'trunk',aAllowedVlans:'10',bAllowedVlans:'10',aNativeVlan:'10',bNativeVlan:'10'};
 const tSwitch={...sw,id:'t',name:'t',ip:'192.168.1.3'};
 assert.equal(ping([a,b,sw,tSwitch],[access('a','s',10),t,access('b','t',10)],'a',b.ip),true);
 assert.equal(ping([a,b,sw,tSwitch],[access('a','s',10),{...t,bAllowedVlans:'20'},access('b','t',10)],'a',b.ip),false);
});
test('invalid and overlapping VLAN interface entries are rejected',()=>{
 const r=ctx.parseRouterVlans({...router,vlanInterfaces:'10,192.168.10.1,255.255.255.0,LAN1;20,192.168.10.2,255.255.255.0,LAN1;4095,10.0.0.1,255.255.255.0,LAN1;30,10.0.0.1,255.255.255.0,LAN9'});
 assert.equal(r.entries.length,1);assert.equal(r.errors.length,3);
});
test('ping streams delayed replies and timeouts with accurate statistics',async()=>{
 const events=[],delays=[];let n=0;
 await ctx.runSimulatedPing({target:'192.168.1.31',probe:()=>({ok:++n<=2}),write:t=>events.push(t),delay:async ms=>{delays.push(ms)}});
 assert.match(events[1],/Reply from/);assert.match(events[2],/timed out/);
 assert.match(events.at(-1),/Sent=4 Received=1 Lost=3/);
 assert.deepEqual(delays,[28,972,1000,1000,1000]);
});
test('cancelled ping stops producing replies',async()=>{
 const events=[];let stop=false;
 await ctx.runSimulatedPing({target:'1.2.3.4',probe:()=>({ok:true}),write:t=>events.push(t),delay:async()=>{stop=true},cancelled:()=>stop});
 assert.equal(events.length,1);
});
