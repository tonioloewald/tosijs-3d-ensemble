import{be,li}from"./site-2c72r6tm.js";import{R}from"./site-xchmwwe1.js";import{_e}from"./site-468nj35s.js";import{o}from"./site-hckmh010.js";class A_ extends be{constructor(e){super(e);this.config=e,this.array=this.registerDataInput("array",R),this.index=this.registerDataInput("index",R,new _e(-1)),this.value=this.registerDataOutput("value",R)}_updateOutputs(e){let i=this.array.getValue(e),r=this.index.getValue(e);if(r===void 0||r===null){this.value.setValue(null,e);return}let t;if(typeof r==="string"){let a=e.decodeIndexReference(r,this.config.referenceCollection);if(a===void 0){this.value.setValue(null,e);return}t=a}else t=li(r);if(i&&t>=0&&t<i.length)this.value.setValue(i[t],e);else this.value.setValue(null,e)}serialize(e){super.serialize(e)}getClassName(){return"FlowGraphArrayIndexBlock"}}var s=!1;function I_(){if(s)return;s=!0,o("FlowGraphArrayIndexBlock",A_)}
export{A_,I_};

//# debugId=CFC6E36B44C9A75664756E2164756E21
//# sourceMappingURL=site-bryr5g23.js.map
