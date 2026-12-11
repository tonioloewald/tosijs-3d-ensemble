import{Bu,be,oi}from"./site-m9r7enxn.js";import{A}from"./site-gaychhwy.js";import{ge}from"./site-scezwksr.js";import{o}from"./site-g0ddn2sr.js";class p_ extends be{constructor(e){super(e);this.config=e,this.type=this.registerDataInput("type",A,e.type),this.value=this.registerDataOutput("value",A),this.index=this.registerDataInput("index",A,new ge(oi(e.index??-1)))}_updateOutputs(e){let s=this.type.getValue(e),r=this.index.getValue(e),i=Bu(e.assetsContext,s,oi(r),this.config.useIndexAsUniqueId);this.value.setValue(i,e)}getClassName(){return"FlowGraphGetAssetBlock"}}var t=!1;function m_(){if(t)return;t=!0,o("FlowGraphGetAssetBlock",p_)}
export{p_,m_};

//# debugId=EEFAE3AA505545F864756E2164756E21
//# sourceMappingURL=site-dy0zv88w.js.map
