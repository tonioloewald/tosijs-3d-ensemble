import{be}from"./site-p8p1gzf6.js";import{A,ci}from"./site-gaychhwy.js";import{ge}from"./site-scezwksr.js";import{o}from"./site-g0ddn2sr.js";class ng extends be{constructor(e){super(e);this.config=e,this.object=this.registerDataInput("object",A),this.array=this.registerDataInput("array",A),this.index=this.registerDataOutput("index",ci,new ge(-1))}_updateOutputs(e){let i=this.object.getValue(e),t=this.array.getValue(e);if(t)this.index.setValue(new ge(t.indexOf(i)),e)}serialize(e){super.serialize(e)}getClassName(){return"FlowGraphIndexOfBlock"}}var r=!1;function og(){if(r)return;r=!0,o("FlowGraphIndexOfBlock",ng)}
export{ng,og};

//# debugId=698B3E6E7BF4C9AC64756E2164756E21
//# sourceMappingURL=site-22dqb8w5.js.map
