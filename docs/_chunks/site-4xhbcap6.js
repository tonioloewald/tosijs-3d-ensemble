import{Yt}from"./site-y2pdn8y9.js";import{He}from"./site-qj82jh99.js";import{o}from"./site-gpsp10qn.js";class Vg extends Yt{constructor(e){super(e);this.condition=this.registerDataInput("condition",He),this.onTrue=this._registerSignalOutput("onTrue"),this.onFalse=this._registerSignalOutput("onFalse")}_execute(e){if(this.condition.getValue(e))this.onTrue._activateSignal(e);else this.onFalse._activateSignal(e)}getClassName(){return"FlowGraphBranchBlock"}}var t=!1;function zg(){if(t)return;t=!0,o("FlowGraphBranchBlock",Vg)}
export{Vg,zg};

//# debugId=C43C9E4EA52B24FF64756E2164756E21
//# sourceMappingURL=site-4xhbcap6.js.map
