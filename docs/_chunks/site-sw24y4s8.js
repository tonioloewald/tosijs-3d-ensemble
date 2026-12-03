import{be,ni}from"./site-ywfdzccj.js";import{R}from"./site-7bnyqvg8.js";import{_e}from"./site-jq6cdk3w.js";import{o}from"./site-e03bk40a.js";class S_ extends be{constructor(e){super(e);this.config=e,this.array=this.registerDataInput("array",R),this.index=this.registerDataInput("index",R,new _e(-1)),this.value=this.registerDataOutput("value",R)}_updateOutputs(e){let i=this.array.getValue(e),r=this.index.getValue(e);if(r===void 0||r===null){this.value.setValue(null,e);return}let t;if(typeof r==="string"){let a=e.decodeIndexReference(r,this.config.referenceCollection);if(a===void 0){this.value.setValue(null,e);return}t=a}else t=ni(r);if(i&&t>=0&&t<i.length)this.value.setValue(i[t],e);else this.value.setValue(null,e)}serialize(e){super.serialize(e)}getClassName(){return"FlowGraphArrayIndexBlock"}}var s=!1;function y_(){if(s)return;s=!0,o("FlowGraphArrayIndexBlock",S_)}
export{S_,y_};

//# debugId=EBD9570B84DC88BC64756E2164756E21
//# sourceMappingURL=site-sw24y4s8.js.map
