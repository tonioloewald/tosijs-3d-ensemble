import{ci}from"./site-6a2b5k0m.js";import{ui}from"./site-s4cb0bgv.js";import{o}from"./site-8c7vjb6c.js";var t="sceneReady";class ov extends ci{get eventKey(){return t}constructor(){super();this.initPriority=-1,this.type="SceneReady",this.eventRef=this.registerDataOutput("event",ui)}_updateOutputs(e){this.eventRef.setValue(e.getEventReference(t),e)}_executeEvent(e,n){return this.eventRef.setValue(e.getEventReference(t),e),this._execute(e),!0}_preparePendingTasks(e){}_cancelPendingTasks(e){}getClassName(){return"FlowGraphSceneReadyEventBlock"}}var r=!1;function av(){if(r)return;r=!0,o("FlowGraphSceneReadyEventBlock",ov)}
export{ov,av};

//# debugId=6A5C8999FC2C47A964756E2164756E21
//# sourceMappingURL=site-yc1vff62.js.map
