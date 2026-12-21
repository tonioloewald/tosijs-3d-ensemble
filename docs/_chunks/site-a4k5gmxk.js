import{be}from"./site-2c72r6tm.js";import{R,ui}from"./site-xchmwwe1.js";function Ep(e,c){let t=c;while(t){let r=e.getObjectReference(t,"nodes");if(r?.startsWith("/nodes/"))return r;t=t.parent}return""}class gA extends be{constructor(e){super(e);this.object=this.registerDataInput("object",R),this.value=this.registerDataOutput("value",ui,"")}_updateOutputs(e){this.value.setValue(Ep(e,this.object.getValue(e)),e)}getClassName(){return"FlowGraphObjectReferenceBlock"}}
export{Ep,gA};

//# debugId=5BA951775964E0F364756E2164756E21
//# sourceMappingURL=site-a4k5gmxk.js.map
