const test=require('node:test');const assert=require('node:assert');const {evaluate}=require('../src/rules');
const now=new Date().toISOString();
test('rate limit',()=>{const a=evaluate({item:{number:9,title:'x',author:'a'},recent:[1,2,3].map(n=>({number:n,title:'y'+n,author:'a',created_at:now}))});assert.equal(a[0].label,'rate-limited')});
test('duplicate',()=>{const a=evaluate({item:{number:9,title:'Fix login crash',author:'a'},recent:[{number:1,title:'Fix login crash!',author:'b',created_at:now}]});assert.equal(a[0].label,'possible-duplicate')});
test('ai disclosure',()=>{const a=evaluate({item:{number:9,title:'x',body:'hello',author:'a'},config:{requireAiDisclosure:true}});assert.equal(a[0].label,'needs-ai-disclosure')});
test('ready',()=>{const a=evaluate({item:{number:9,title:'x',author:'a'}});assert.equal(a[0].label,'ready-for-review')});
