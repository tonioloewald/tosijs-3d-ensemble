import{Ke,_i,bc}from"./site-fxscyhfm.js";import{vi}from"./site-2ej4p9gq.js";import{o}from"./site-73szdbrm.js";class Cv extends Ke{constructor(e){super(e);this.delayIndex=this.registerDataInput("delayIndex",vi)}_execute(e,l){let a=_i(this.delayIndex.getValue(e));if(a<0||isNaN(a)||!isFinite(a)){if(this.config?.ignoreInvalidDelay){this.out._activateSignal(e);return}return this._reportError(e,"Invalid delay index")}let i=e._getGlobalContextVariable("pendingDelays",[]),r=i[a];if(r)r.dispose(),delete i[a],e._setGlobalContextVariable("pendingDelays",i);bc(e,a),this.out._activateSignal(e)}getClassName(){return"FlowGraphCancelDelayBlock"}}var t=!1;function Ev(){if(t)return;t=!0,o("FlowGraphCancelDelayBlock",Cv)}
export{Cv,Ev};

//# debugId=E00A08C267ECC2C564756E2164756E21
//# sourceMappingURL=site-bc6phad2.js.map
