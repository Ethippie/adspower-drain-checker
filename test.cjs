const assert=require('node:assert/strict'),fs=require('fs'),crypto=require('crypto').webcrypto;
const html=fs.readFileSync('index.html','utf8'),d={input:{value:'',focus(){}},result:{},clear:{},go:{},demo:{},data:{textContent:html.split('application/json">')[1].split('</script>')[0]},dots:{getContext(){return {beginPath(){},arc(){},fill(){}}}}};
const document={getElementById:id=>d[id]};
eval(html.split('<script>')[1].split('</script>')[0]);
(async()=>{
await d.demo.onclick();const result=()=>d.result.textContent;
console.log(result().slice(0,600));assert(result().includes('0x9e6b08e53230'));assert(result().includes('0x3d3c0a8e8e22'));
const addr=d.input.value;
d.input.value+=' '+addr.toUpperCase()+' 0x'+'0'.repeat(40);
await d.demo.onclick();assert(result().includes('Clear your list'));await d.go.onclick();assert(result().includes('1 of 2'));
d.clear.onclick();assert.equal(result(),'');
for(const [a,s] of [['','paused'],['0x'+'f'.repeat(64),'paused'],['0x'+'0'.repeat(40),'NO MATCHES'],['0x87e2c2c557b3EEa5AbCFc384dC48F66ddf275e38','MATCH FOUND']]){d.input.value=a;await d.go.onclick();assert(result().includes(s))}
console.log('PASS')
})();
