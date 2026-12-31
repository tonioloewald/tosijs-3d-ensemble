import{Te}from"./site-fxscyhfm.js";import{R,xi}from"./site-2ej4p9gq.js";function Lm(e,c){let t=c;while(t){let r=e.getObjectReference(t,"nodes");if(r?.startsWith("/nodes/"))return r;t=t.parent}return""}class sI extends Te{constructor(e){super(e);this.object=this.registerDataInput("object",R),this.value=this.registerDataOutput("value",xi,"")}_updateOutputs(e){this.value.setValue(Lm(e,this.object.getValue(e)),e)}getClassName(){return"FlowGraphObjectReferenceBlock"}}
export{Lm,sI};

//# debugId=84DBC2E5F9A2D39364756E2164756E21
//# sourceMappingURL=site-8nbdjnkk.js.map
