import{Dh,Te,_i}from"./site-fxscyhfm.js";import{R}from"./site-2ej4p9gq.js";import{xe}from"./site-3ta1nvn4.js";import{o}from"./site-73szdbrm.js";class Ax extends Te{constructor(e){super(e);this.config=e,this.type=this.registerDataInput("type",R,e.type),this.value=this.registerDataOutput("value",R),this.index=this.registerDataInput("index",R,new xe(_i(e.index??-1)))}_updateOutputs(e){let s=this.type.getValue(e),r=this.index.getValue(e),i=Dh(e.assetsContext,s,_i(r),this.config.useIndexAsUniqueId);this.value.setValue(i,e)}getClassName(){return"FlowGraphGetAssetBlock"}}var t=!1;function wx(){if(t)return;t=!0,o("FlowGraphGetAssetBlock",Ax)}
export{Ax,wx};

//# debugId=CA854E7A9F49E0D264756E2164756E21
//# sourceMappingURL=site-5mh2wzv8.js.map
