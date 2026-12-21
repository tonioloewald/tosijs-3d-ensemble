import{be}from"./site-6a2b5k0m.js";import{R,ui}from"./site-s4cb0bgv.js";function Ep(e,c){let t=c;while(t){let r=e.getObjectReference(t,"nodes");if(r?.startsWith("/nodes/"))return r;t=t.parent}return""}class _A extends be{constructor(e){super(e);this.object=this.registerDataInput("object",R),this.value=this.registerDataOutput("value",ui,"")}_updateOutputs(e){this.value.setValue(Ep(e,this.object.getValue(e)),e)}getClassName(){return"FlowGraphObjectReferenceBlock"}}
export{Ep,_A};

//# debugId=87B4A42FFCD28B6F64756E2164756E21
//# sourceMappingURL=site-v54xtjmm.js.map
