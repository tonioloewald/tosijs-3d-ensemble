import{Ye}from"./site-ywfdzccj.js";import{ai,He}from"./site-7bnyqvg8.js";import{o}from"./site-e03bk40a.js";class nx extends Ye{constructor(t){super(t);this.event=this.registerDataInput("event",ai),this.stopImmediate=this.registerDataInput("stopImmediate",He,!1)}_execute(t){let i=this.event.getValue(t),a=this.stopImmediate.getValue(t);t.configuration.coordinator.stopEventPropagation(i,a),this.out._activateSignal(t)}getClassName(){return"FlowGraphStopEventPropagationBlock"}}var e=!1;function ox(){if(e)return;e=!0,o("FlowGraphStopEventPropagationBlock",nx)}
export{nx,ox};

//# debugId=FFEFDF7E30A40FC364756E2164756E21
//# sourceMappingURL=site-htmdvks0.js.map
