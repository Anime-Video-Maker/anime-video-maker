import test from 'node:test';
import assert from 'node:assert/strict';
import { planCrop, checkFrame } from './index.js';

const image = { width: 1920, height: 1080, type: 'image/png', size: 240000 };
const check = overrides => checkFrame({ ...image, ...overrides });
const crop = overrides => planCrop({ ...image, ratio: '9:16', ...overrides });

test('official file and dimension limits are inclusive', () => {
  for (const type of ['image/png', 'image/jpeg', 'IMAGE/WEBP']) {
    for (const [width, height] of [[300,750],[750,300],[9200,5000]]) {
      assert.deepEqual(check({type,width,height,size:10485760}), {ok:true,issues:[]});
    }
  }
});
test('reports independent upload issues together', () => {
  assert.deepEqual(check({width:299,size:10485761,type:'image/gif'}),
    {ok:false,issues:['format','file-size','dimensions','aspect-ratio']});
  assert.deepEqual(check({width:9201,height:5000}).issues,['pixel-count']);
  assert.deepEqual(check({size:0}).issues,['empty']);
});
test('missing and invalid metadata', () => {
  for (const width of [0,-2,NaN,1.5,Infinity,'320']) assert.throws(()=>check({width}),RangeError);
  for (const size of [undefined,-1,0.4]) assert.throws(()=>check({size}),TypeError);
  assert.throws(()=>check({type:null}),TypeError);
});
test('README portrait, centered square and exact landscape', () => {
  assert.deepEqual(crop({focusX:0.75}),{x:1139,y:4,width:603,height:1072});
  assert.deepEqual(crop({ratio:'1:1'}),{x:420,y:0,width:1080,height:1080});
  assert.deepEqual(crop({ratio:'16:9'}),{x:0,y:0,width:1920,height:1080});
});
test('exact ratios and edge clamping across orientations', () => {
  for (const ratio of ['16:9','9:16','1:1','21:9','4:3','3:4']) {
    const [w,h] = ratio.split(':').map(Number);
    for (const [width,height] of [[1600,901],[601,1400],[300,300]]) {
      for (const focus of [0,0.15,0.5,0.9,1]) {
        const c=crop({width,height,ratio,focusX:focus,focusY:focus});
        assert.equal(c.width*h,c.height*w);
        assert.ok(c.x>=0 && c.y>=0 && c.x+c.width<=width && c.y+c.height<=height);
        if (focus===0) assert.deepEqual([c.x,c.y],[0,0]);
        if (focus===1) assert.deepEqual([c.x+c.width,c.y+c.height],[width,height]);
      }
    }
  }
  assert.equal(crop({width:700,height:300,ratio:'21:9'}).width,700);
});
test('rejects impossible crops and out-of-bounds focus', () => {
  for (const input of [{ratio:'5:4'},{width:8},{focusX:1.1},{focusY:-1},{focusY:NaN}])
    assert.throws(()=>crop(input),RangeError);
});
