import{Ye}from"./site-ywfdzccj.js";import{He}from"./site-7bnyqvg8.js";import{o}from"./site-e03bk40a.js";import{c}from"./site-h3pwfkan.js";class ch extends Ye{constructor(t){super(t);this.config=t,this.condition=this.registerDataInput("condition",He),this.executionFlow=this._registerSignalOutput("executionFlow"),this.completed=this._registerSignalOutput("completed"),this._unregisterSignalOutput("out")}_execute(t,r){let i=this.condition.getValue(t);if(this.config?.doWhile&&!i)this.executionFlow._activateSignal(t);let e=0;while(i){if(this.executionFlow._activateSignal(t),++e,e>=ch.MaxLoopCount){c.Warn("FlowGraphWhileLoopBlock: Max loop count reached. Breaking.");break}i=this.condition.getValue(t)}this.completed._activateSignal(t)}getClassName(){return"FlowGraphWhileLoopBlock"}}ch.MaxLoopCount=1000;var l=!1;function wg(){if(l)return;l=!0,o("FlowGraphWhileLoopBlock",ch)}
export{ch,wg};

//# debugId=F4EAAF81F8B8044164756E2164756E21
//# sourceMappingURL=site-y0pf4r66.js.map
