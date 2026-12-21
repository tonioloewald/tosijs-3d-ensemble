import{be,li}from"./site-6a2b5k0m.js";import{R}from"./site-s4cb0bgv.js";import{ge}from"./site-mmp92cx0.js";import{o}from"./site-8c7vjb6c.js";class Ag extends be{constructor(e){super(e);this.config=e,this.array=this.registerDataInput("array",R),this.index=this.registerDataInput("index",R,new ge(-1)),this.value=this.registerDataOutput("value",R)}_updateOutputs(e){let i=this.array.getValue(e),r=this.index.getValue(e);if(r===void 0||r===null){this.value.setValue(null,e);return}let t;if(typeof r==="string"){let a=e.decodeIndexReference(r,this.config.referenceCollection);if(a===void 0){this.value.setValue(null,e);return}t=a}else t=li(r);if(i&&t>=0&&t<i.length)this.value.setValue(i[t],e);else this.value.setValue(null,e)}serialize(e){super.serialize(e)}getClassName(){return"FlowGraphArrayIndexBlock"}}var s=!1;function wg(){if(s)return;s=!0,o("FlowGraphArrayIndexBlock",Ag)}
export{Ag,wg};

//# debugId=8835D1DFA128651364756E2164756E21
//# sourceMappingURL=site-b188cry5.js.map
