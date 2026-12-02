import{be}from"./site-y2pdn8y9.js";import{R,He}from"./site-qj82jh99.js";import{o}from"./site-gpsp10qn.js";class ig extends be{constructor(t){super(t);this.condition=this.registerDataInput("condition",He),this.onTrue=this.registerDataInput("onTrue",R),this.onFalse=this.registerDataInput("onFalse",R),this.output=this.registerDataOutput("output",R)}_updateOutputs(t){let i=this.condition.getValue(t);this.output.setValue(i?this.onTrue.getValue(t):this.onFalse.getValue(t),t)}getClassName(){return"FlowGraphConditionalBlock"}}var e=!1;function rg(){if(e)return;e=!0,o("FlowGraphConditionalBlock",ig)}
export{ig,rg};

//# debugId=AEDF11195DD7A4D764756E2164756E21
//# sourceMappingURL=site-amkkyqcb.js.map
