import{Zt}from"./site-2c72r6tm.js";import{He}from"./site-xchmwwe1.js";import{o}from"./site-hckmh010.js";class Xg extends Zt{constructor(e){super(e);this.condition=this.registerDataInput("condition",He),this.onTrue=this._registerSignalOutput("onTrue"),this.onFalse=this._registerSignalOutput("onFalse")}_execute(e){if(this.condition.getValue(e))this.onTrue._activateSignal(e);else this.onFalse._activateSignal(e)}getClassName(){return"FlowGraphBranchBlock"}}var t=!1;function $g(){if(t)return;t=!0,o("FlowGraphBranchBlock",Xg)}
export{Xg,$g};

//# debugId=9BA4DD30896A93E964756E2164756E21
//# sourceMappingURL=site-g5g5w0zs.js.map
