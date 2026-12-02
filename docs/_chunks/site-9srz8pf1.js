import{oi}from"./site-y2pdn8y9.js";import{ai}from"./site-qj82jh99.js";import{o}from"./site-gpsp10qn.js";var t="sceneReady";class e0 extends oi{get eventKey(){return t}constructor(){super();this.initPriority=-1,this.type="SceneReady",this.eventRef=this.registerDataOutput("event",ai)}_updateOutputs(e){this.eventRef.setValue(e.getEventReference(t),e)}_executeEvent(e,n){return this.eventRef.setValue(e.getEventReference(t),e),this._execute(e),!0}_preparePendingTasks(e){}_cancelPendingTasks(e){}getClassName(){return"FlowGraphSceneReadyEventBlock"}}var r=!1;function t0(){if(r)return;r=!0,o("FlowGraphSceneReadyEventBlock",e0)}
export{e0,t0};

//# debugId=6C5D5E0A08D3FB8864756E2164756E21
//# sourceMappingURL=site-9srz8pf1.js.map
