import{be}from"./site-6a2b5k0m.js";import{R,hi}from"./site-s4cb0bgv.js";import{ge}from"./site-mmp92cx0.js";import{o}from"./site-8c7vjb6c.js";class ng extends be{constructor(e){super(e);this.config=e,this.object=this.registerDataInput("object",R),this.array=this.registerDataInput("array",R),this.index=this.registerDataOutput("index",hi,new ge(-1))}_updateOutputs(e){let i=this.object.getValue(e),t=this.array.getValue(e);if(t)this.index.setValue(new ge(t.indexOf(i)),e)}serialize(e){super.serialize(e)}getClassName(){return"FlowGraphIndexOfBlock"}}var r=!1;function og(){if(r)return;r=!0,o("FlowGraphIndexOfBlock",ng)}
export{ng,og};

//# debugId=78B1A5E69F636E0F64756E2164756E21
//# sourceMappingURL=site-25wqbm7f.js.map
