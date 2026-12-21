import{Bu,be,li}from"./site-2c72r6tm.js";import{R}from"./site-xchmwwe1.js";import{_e}from"./site-468nj35s.js";import{o}from"./site-hckmh010.js";class pg extends be{constructor(e){super(e);this.config=e,this.type=this.registerDataInput("type",R,e.type),this.value=this.registerDataOutput("value",R),this.index=this.registerDataInput("index",R,new _e(li(e.index??-1)))}_updateOutputs(e){let s=this.type.getValue(e),r=this.index.getValue(e),i=Bu(e.assetsContext,s,li(r),this.config.useIndexAsUniqueId);this.value.setValue(i,e)}getClassName(){return"FlowGraphGetAssetBlock"}}var t=!1;function mg(){if(t)return;t=!0,o("FlowGraphGetAssetBlock",pg)}
export{pg,mg};

//# debugId=A4665BAE2530793264756E2164756E21
//# sourceMappingURL=site-5dgs3ry3.js.map
