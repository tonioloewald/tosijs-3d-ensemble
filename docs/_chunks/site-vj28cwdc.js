import{Ye,ni,Ml}from"./site-y2pdn8y9.js";import{li}from"./site-qj82jh99.js";import{o}from"./site-gpsp10qn.js";class Wg extends Ye{constructor(e){super(e);this.delayIndex=this.registerDataInput("delayIndex",li)}_execute(e,l){let a=ni(this.delayIndex.getValue(e));if(a<0||isNaN(a)||!isFinite(a)){if(this.config?.ignoreInvalidDelay){this.out._activateSignal(e);return}return this._reportError(e,"Invalid delay index")}let i=e._getGlobalContextVariable("pendingDelays",[]),r=i[a];if(r)r.dispose(),delete i[a],e._setGlobalContextVariable("pendingDelays",i);Ml(e,a),this.out._activateSignal(e)}getClassName(){return"FlowGraphCancelDelayBlock"}}var t=!1;function Hg(){if(t)return;t=!0,o("FlowGraphCancelDelayBlock",Wg)}
export{Wg,Hg};

//# debugId=F86EADEAE3CD074964756E2164756E21
//# sourceMappingURL=site-vj28cwdc.js.map
