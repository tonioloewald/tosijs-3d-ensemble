import{si}from"./site-fxscyhfm.js";import{je}from"./site-2ej4p9gq.js";import{o}from"./site-73szdbrm.js";class bv extends si{constructor(e){super(e);this.condition=this.registerDataInput("condition",je),this.onTrue=this._registerSignalOutput("onTrue"),this.onFalse=this._registerSignalOutput("onFalse")}_execute(e){if(this.condition.getValue(e))this.onTrue._activateSignal(e);else this.onFalse._activateSignal(e)}getClassName(){return"FlowGraphBranchBlock"}}var t=!1;function Sv(){if(t)return;t=!0,o("FlowGraphBranchBlock",bv)}
export{bv,Sv};

//# debugId=CFFDC37257D283FB64756E2164756E21
//# sourceMappingURL=site-3ztn1e77.js.map
