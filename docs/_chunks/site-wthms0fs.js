import{je,oi,Pl}from"./site-m9r7enxn.js";import{ci}from"./site-gaychhwy.js";import{o}from"./site-g0ddn2sr.js";class Q_ extends je{constructor(e){super(e);this.delayIndex=this.registerDataInput("delayIndex",ci)}_execute(e,l){let a=oi(this.delayIndex.getValue(e));if(a<0||isNaN(a)||!isFinite(a)){if(this.config?.ignoreInvalidDelay){this.out._activateSignal(e);return}return this._reportError(e,"Invalid delay index")}let i=e._getGlobalContextVariable("pendingDelays",[]),r=i[a];if(r)r.dispose(),delete i[a],e._setGlobalContextVariable("pendingDelays",i);Pl(e,a),this.out._activateSignal(e)}getClassName(){return"FlowGraphCancelDelayBlock"}}var t=!1;function q_(){if(t)return;t=!0,o("FlowGraphCancelDelayBlock",Q_)}
export{Q_,q_};

//# debugId=A15713EACCD59ECD64756E2164756E21
//# sourceMappingURL=site-wthms0fs.js.map
