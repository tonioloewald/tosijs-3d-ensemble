import{be,oi}from"./site-p8p1gzf6.js";import{A}from"./site-gaychhwy.js";import{ge}from"./site-scezwksr.js";import{o}from"./site-g0ddn2sr.js";class Rg extends be{constructor(e){super(e);this.config=e,this.array=this.registerDataInput("array",A),this.index=this.registerDataInput("index",A,new ge(-1)),this.value=this.registerDataOutput("value",A)}_updateOutputs(e){let i=this.array.getValue(e),r=this.index.getValue(e);if(r===void 0||r===null){this.value.setValue(null,e);return}let t;if(typeof r==="string"){let a=e.decodeIndexReference(r,this.config.referenceCollection);if(a===void 0){this.value.setValue(null,e);return}t=a}else t=oi(r);if(i&&t>=0&&t<i.length)this.value.setValue(i[t],e);else this.value.setValue(null,e)}serialize(e){super.serialize(e)}getClassName(){return"FlowGraphArrayIndexBlock"}}var s=!1;function wg(){if(s)return;s=!0,o("FlowGraphArrayIndexBlock",Rg)}
export{Rg,wg};

//# debugId=EB9ABBDE42FA387564756E2164756E21
//# sourceMappingURL=site-wsx7w4cj.js.map
