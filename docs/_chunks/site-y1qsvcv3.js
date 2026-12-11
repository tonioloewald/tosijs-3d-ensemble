import{be}from"./site-m9r7enxn.js";import{A,li}from"./site-gaychhwy.js";function Ap(e,c){let t=c;while(t){let r=e.getObjectReference(t,"nodes");if(r?.startsWith("/nodes/"))return r;t=t.parent}return""}class wR extends be{constructor(e){super(e);this.object=this.registerDataInput("object",A),this.value=this.registerDataOutput("value",li,"")}_updateOutputs(e){this.value.setValue(Ap(e,this.object.getValue(e)),e)}getClassName(){return"FlowGraphObjectReferenceBlock"}}
export{Ap,wR};

//# debugId=41C1ED9792B2B42E64756E2164756E21
//# sourceMappingURL=site-y1qsvcv3.js.map
