import{je}from"./site-2c72r6tm.js";import{ui,He}from"./site-xchmwwe1.js";import{o}from"./site-hckmh010.js";class hx extends je{constructor(t){super(t);this.event=this.registerDataInput("event",ui),this.stopImmediate=this.registerDataInput("stopImmediate",He,!1)}_execute(t){let i=this.event.getValue(t),a=this.stopImmediate.getValue(t);t.configuration.coordinator.stopEventPropagation(i,a),this.out._activateSignal(t)}getClassName(){return"FlowGraphStopEventPropagationBlock"}}var e=!1;function fx(){if(e)return;e=!0,o("FlowGraphStopEventPropagationBlock",hx)}
export{hx,fx};

//# debugId=561DB94DAE2F54E564756E2164756E21
//# sourceMappingURL=site-fgy51v19.js.map
