import{be}from"./site-2c72r6tm.js";import{R,He}from"./site-xchmwwe1.js";import{o}from"./site-hckmh010.js";class lg extends be{constructor(t){super(t);this.condition=this.registerDataInput("condition",He),this.onTrue=this.registerDataInput("onTrue",R),this.onFalse=this.registerDataInput("onFalse",R),this.output=this.registerDataOutput("output",R)}_updateOutputs(t){let i=this.condition.getValue(t);this.output.setValue(i?this.onTrue.getValue(t):this.onFalse.getValue(t),t)}getClassName(){return"FlowGraphConditionalBlock"}}var e=!1;function cg(){if(e)return;e=!0,o("FlowGraphConditionalBlock",lg)}
export{lg,cg};

//# debugId=172B772583F64E4764756E2164756E21
//# sourceMappingURL=site-qntscbg2.js.map
