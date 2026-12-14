importScripts('ort.wasm.min.js')
ort.env.wasm.numThreads=1
ort.env.wasm.simd=true
ort.env.wasm.wasmPaths=new URL('./',location.href).href
let vocab,model,latest=0,cache=new Map()
async function init(){
 const response=await fetch('vocab.txt')
 if(!response.ok)throw Error('Vocabulary unavailable')
 vocab=new Map((await response.text()).split(/\r?\n/).map((w,i)=>[w,i]))
 model=await ort.InferenceSession.create('model_quantized.onnx',{executionProviders:['wasm']})
}
const ready=init()
function tokenize(text){
 const ids=[101]
 for(const word of text.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').match(/[\p{L}\p{N}]+|[^\s]/gu)||[]){
  let pieces=[]
  for(let i=0;i<word.length;){
   let j=Math.min(word.length,i+100),id
   while(j>i && (id=vocab.get((i?'##':'')+word.slice(i,j)))===undefined)j--
   if(i===j){pieces=[100];break}
   pieces.push(id);i=j
  }
  ids.push(...pieces)
  if(ids.length>=255)break
 }
 return [...ids.slice(0,255),102]
}
async function embed(text){
 if(cache.has(text))return cache.get(text)
 const ids=tokenize(text),n=ids.length
 const feeds=Object.fromEntries(model.inputNames.map(name=>[name,new ort.Tensor('int64',BigInt64Array.from(name==='input_ids'?ids:Array(n).fill(name==='attention_mask'?1:0),BigInt),[1,n])]))
 const out=await model.run(feeds),values=out.last_hidden_state.data
 const vector=new Float32Array(384)
 for(let i=0;i<values.length;i++)vector[i%384]+=values[i]
 const norm=Math.hypot(...vector)||1
 for(let i=0;i<384;i++)vector[i]/=norm
 cache.set(text,vector)
 return vector
}
onmessage=async({data:{id,query,notes}})=>{
 latest=id
 try{
  await ready
  const keep=new Set(notes)
  for(const key of cache.keys())if(!keep.has(key))cache.delete(key)
  const q=await embed(query),scores=[]
  for(const note of notes){
   if(id!==latest)return
   const v=await embed(note)
   scores.push(v.reduce((s,x,i)=>s+x*q[i],0))
  }
  postMessage({id,scores})
 }catch(e){console.error(e);postMessage({id,error:true})}
}
