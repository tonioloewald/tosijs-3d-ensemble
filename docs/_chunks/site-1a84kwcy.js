import{Bu,be,li}from"./site-6a2b5k0m.js";import{R}from"./site-s4cb0bgv.js";import{ge}from"./site-mmp92cx0.js";import{o}from"./site-8c7vjb6c.js";class p_ extends be{constructor(e){super(e);this.config=e,this.type=this.registerDataInput("type",R,e.type),this.value=this.registerDataOutput("value",R),this.index=this.registerDataInput("index",R,new ge(li(e.index??-1)))}_updateOutputs(e){let s=this.type.getValue(e),r=this.index.getValue(e),i=Bu(e.assetsContext,s,li(r),this.config.useIndexAsUniqueId);this.value.setValue(i,e)}getClassName(){return"FlowGraphGetAssetBlock"}}var t=!1;function m_(){if(t)return;t=!0,o("FlowGraphGetAssetBlock",p_)}
export{p_,m_};

//# debugId=752322E93465695864756E2164756E21
//# sourceMappingURL=site-1a84kwcy.js.map
