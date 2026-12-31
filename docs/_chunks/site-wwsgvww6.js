import{gi}from"./site-fxscyhfm.js";import{xi}from"./site-2ej4p9gq.js";import{o}from"./site-73szdbrm.js";var t="sceneReady";class Ov extends gi{get eventKey(){return t}constructor(){super();this.initPriority=-1,this.type="SceneReady",this.eventRef=this.registerDataOutput("event",xi)}_updateOutputs(e){this.eventRef.setValue(e.getEventReference(t),e)}_executeEvent(e,n){return this.eventRef.setValue(e.getEventReference(t),e),this._execute(e),!0}_preparePendingTasks(e){}_cancelPendingTasks(e){}getClassName(){return"FlowGraphSceneReadyEventBlock"}}var r=!1;function Dv(){if(r)return;r=!0,o("FlowGraphSceneReadyEventBlock",Ov)}
export{Ov,Dv};

//# debugId=198190F9000DF53864756E2164756E21
//# sourceMappingURL=site-wwsgvww6.js.map
