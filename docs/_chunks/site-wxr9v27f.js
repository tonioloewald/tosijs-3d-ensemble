import{je,li,Ol}from"./site-2c72r6tm.js";import{hi}from"./site-xchmwwe1.js";import{o}from"./site-hckmh010.js";class Qg extends je{constructor(e){super(e);this.delayIndex=this.registerDataInput("delayIndex",hi)}_execute(e,l){let a=li(this.delayIndex.getValue(e));if(a<0||isNaN(a)||!isFinite(a)){if(this.config?.ignoreInvalidDelay){this.out._activateSignal(e);return}return this._reportError(e,"Invalid delay index")}let i=e._getGlobalContextVariable("pendingDelays",[]),r=i[a];if(r)r.dispose(),delete i[a],e._setGlobalContextVariable("pendingDelays",i);Ol(e,a),this.out._activateSignal(e)}getClassName(){return"FlowGraphCancelDelayBlock"}}var t=!1;function qg(){if(t)return;t=!0,o("FlowGraphCancelDelayBlock",Qg)}
export{Qg,qg};

//# debugId=A76C1526F613482064756E2164756E21
//# sourceMappingURL=site-wxr9v27f.js.map
