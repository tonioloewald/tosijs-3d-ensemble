import{je,li,Ol}from"./site-6a2b5k0m.js";import{hi}from"./site-s4cb0bgv.js";import{o}from"./site-8c7vjb6c.js";class Q_ extends je{constructor(e){super(e);this.delayIndex=this.registerDataInput("delayIndex",hi)}_execute(e,l){let a=li(this.delayIndex.getValue(e));if(a<0||isNaN(a)||!isFinite(a)){if(this.config?.ignoreInvalidDelay){this.out._activateSignal(e);return}return this._reportError(e,"Invalid delay index")}let i=e._getGlobalContextVariable("pendingDelays",[]),r=i[a];if(r)r.dispose(),delete i[a],e._setGlobalContextVariable("pendingDelays",i);Ol(e,a),this.out._activateSignal(e)}getClassName(){return"FlowGraphCancelDelayBlock"}}var t=!1;function q_(){if(t)return;t=!0,o("FlowGraphCancelDelayBlock",Q_)}
export{Q_,q_};

//# debugId=DC2FE26F942A51F364756E2164756E21
//# sourceMappingURL=site-xvvv37dr.js.map
