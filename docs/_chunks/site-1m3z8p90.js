import{je}from"./site-m9r7enxn.js";import{He}from"./site-gaychhwy.js";import{o}from"./site-g0ddn2sr.js";import{c}from"./site-h3pwfkan.js";class ph extends je{constructor(t){super(t);this.config=t,this.condition=this.registerDataInput("condition",He),this.executionFlow=this._registerSignalOutput("executionFlow"),this.completed=this._registerSignalOutput("completed"),this._unregisterSignalOutput("out")}_execute(t,r){let i=this.condition.getValue(t);if(this.config?.doWhile&&!i)this.executionFlow._activateSignal(t);let e=0;while(i){if(this.executionFlow._activateSignal(t),++e,e>=ph.MaxLoopCount){c.Warn("FlowGraphWhileLoopBlock: Max loop count reached. Breaking.");break}i=this.condition.getValue(t)}this.completed._activateSignal(t)}getClassName(){return"FlowGraphWhileLoopBlock"}}ph.MaxLoopCount=1000;var l=!1;function N_(){if(l)return;l=!0,o("FlowGraphWhileLoopBlock",ph)}
export{ph,N_};

//# debugId=F2E494C4677D409A64756E2164756E21
//# sourceMappingURL=site-1m3z8p90.js.map
