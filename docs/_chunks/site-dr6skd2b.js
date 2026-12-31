import{Te,_i}from"./site-fxscyhfm.js";import{R}from"./site-2ej4p9gq.js";import{xe}from"./site-3ta1nvn4.js";import{o}from"./site-73szdbrm.js";class Bg extends Te{constructor(e){super(e);this.config=e,this.array=this.registerDataInput("array",R),this.index=this.registerDataInput("index",R,new xe(-1)),this.value=this.registerDataOutput("value",R)}_updateOutputs(e){let i=this.array.getValue(e),r=this.index.getValue(e);if(r===void 0||r===null){this.value.setValue(null,e);return}let t;if(typeof r==="string"){let a=e.decodeIndexReference(r,this.config.referenceCollection);if(a===void 0){this.value.setValue(null,e);return}t=a}else t=_i(r);if(i&&t>=0&&t<i.length)this.value.setValue(i[t],e);else this.value.setValue(null,e)}serialize(e){super.serialize(e)}getClassName(){return"FlowGraphArrayIndexBlock"}}var s=!1;function Fg(){if(s)return;s=!0,o("FlowGraphArrayIndexBlock",Bg)}
export{Bg,Fg};

//# debugId=051175D4657D99F764756E2164756E21
//# sourceMappingURL=site-dr6skd2b.js.map
