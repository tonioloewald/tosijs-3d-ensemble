import{Te}from"./site-fxscyhfm.js";import{R,vi}from"./site-2ej4p9gq.js";import{xe}from"./site-3ta1nvn4.js";import{o}from"./site-73szdbrm.js";class _g extends Te{constructor(e){super(e);this.config=e,this.object=this.registerDataInput("object",R),this.array=this.registerDataInput("array",R),this.index=this.registerDataOutput("index",vi,new xe(-1))}_updateOutputs(e){let i=this.object.getValue(e),t=this.array.getValue(e);if(t)this.index.setValue(new xe(t.indexOf(i)),e)}serialize(e){super.serialize(e)}getClassName(){return"FlowGraphIndexOfBlock"}}var r=!1;function gg(){if(r)return;r=!0,o("FlowGraphIndexOfBlock",_g)}
export{_g,gg};

//# debugId=F81E64E1757BAEBF64756E2164756E21
//# sourceMappingURL=site-fgc35bv7.js.map
