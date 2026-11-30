import{Yt}from"./site-0qcp10b6.js";import{He}from"./site-k39ttcq6.js";import{o}from"./site-wb5mhmd7.js";class Vg extends Yt{constructor(e){super(e);this.condition=this.registerDataInput("condition",He),this.onTrue=this._registerSignalOutput("onTrue"),this.onFalse=this._registerSignalOutput("onFalse")}_execute(e){if(this.condition.getValue(e))this.onTrue._activateSignal(e);else this.onFalse._activateSignal(e)}getClassName(){return"FlowGraphBranchBlock"}}var t=!1;function zg(){if(t)return;t=!0,o("FlowGraphBranchBlock",Vg)}
export{Vg,zg};

//# debugId=C43C9E4EA52B24FF64756E2164756E21
//# sourceMappingURL=site-h7pqcj5y.js.map
