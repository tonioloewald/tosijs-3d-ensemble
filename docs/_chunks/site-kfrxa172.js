import{Ou,be,ni}from"./site-ywfdzccj.js";import{R}from"./site-7bnyqvg8.js";import{_e}from"./site-jq6cdk3w.js";import{o}from"./site-e03bk40a.js";class lg extends be{constructor(e){super(e);this.config=e,this.type=this.registerDataInput("type",R,e.type),this.value=this.registerDataOutput("value",R),this.index=this.registerDataInput("index",R,new _e(ni(e.index??-1)))}_updateOutputs(e){let s=this.type.getValue(e),r=this.index.getValue(e),i=Ou(e.assetsContext,s,ni(r),this.config.useIndexAsUniqueId);this.value.setValue(i,e)}getClassName(){return"FlowGraphGetAssetBlock"}}var t=!1;function cg(){if(t)return;t=!0,o("FlowGraphGetAssetBlock",lg)}
export{lg,cg};

//# debugId=80393EB59E568DCB64756E2164756E21
//# sourceMappingURL=site-kfrxa172.js.map
