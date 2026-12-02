import{be}from"./site-y2pdn8y9.js";import{R,ai}from"./site-qj82jh99.js";function Sp(e,c){let t=c;while(t){let r=e.getObjectReference(t,"nodes");if(r?.startsWith("/nodes/"))return r;t=t.parent}return""}class yA extends be{constructor(e){super(e);this.object=this.registerDataInput("object",R),this.value=this.registerDataOutput("value",ai,"")}_updateOutputs(e){this.value.setValue(Sp(e,this.object.getValue(e)),e)}getClassName(){return"FlowGraphObjectReferenceBlock"}}
export{Sp,yA};

//# debugId=CD4900467891AB4964756E2164756E21
//# sourceMappingURL=site-svqxg1bt.js.map
