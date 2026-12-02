import{Ye}from"./site-y2pdn8y9.js";import{ai,He}from"./site-qj82jh99.js";import{o}from"./site-gpsp10qn.js";class nx extends Ye{constructor(t){super(t);this.event=this.registerDataInput("event",ai),this.stopImmediate=this.registerDataInput("stopImmediate",He,!1)}_execute(t){let i=this.event.getValue(t),a=this.stopImmediate.getValue(t);t.configuration.coordinator.stopEventPropagation(i,a),this.out._activateSignal(t)}getClassName(){return"FlowGraphStopEventPropagationBlock"}}var e=!1;function ox(){if(e)return;e=!0,o("FlowGraphStopEventPropagationBlock",nx)}
export{nx,ox};

//# debugId=FFEFDF7E30A40FC364756E2164756E21
//# sourceMappingURL=site-f2zr5et5.js.map
