import{Ke}from"./site-fxscyhfm.js";import{je}from"./site-2ej4p9gq.js";import{o}from"./site-73szdbrm.js";import{c}from"./site-h3pwfkan.js";class ff extends Ke{constructor(t){super(t);this.config=t,this.condition=this.registerDataInput("condition",je),this.executionFlow=this._registerSignalOutput("executionFlow"),this.completed=this._registerSignalOutput("completed"),this._unregisterSignalOutput("out")}_execute(t,r){let i=this.condition.getValue(t);if(this.config?.doWhile&&!i)this.executionFlow._activateSignal(t);let e=0;while(i){if(this.executionFlow._activateSignal(t),++e,e>=ff.MaxLoopCount){c.Warn("FlowGraphWhileLoopBlock: Max loop count reached. Breaking.");break}i=this.condition.getValue(t)}this.completed._activateSignal(t)}getClassName(){return"FlowGraphWhileLoopBlock"}}ff.MaxLoopCount=1000;var l=!1;function jx(){if(l)return;l=!0,o("FlowGraphWhileLoopBlock",ff)}
export{ff,jx};

//# debugId=B20ABEEDDF77C4E564756E2164756E21
//# sourceMappingURL=site-2p17fhrt.js.map
