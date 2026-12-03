import{rs,oi}from"./site-ywfdzccj.js";import{R,F}from"./site-7bnyqvg8.js";import{o}from"./site-e03bk40a.js";class K_ extends oi{constructor(e){super(e);this.type="PointerOver",this.pointerId=this.registerDataOutput("pointerId",F),this.targetMesh=this.registerDataInput("targetMesh",R,e?.targetMesh),this.meshUnderPointer=this.registerDataOutput("meshUnderPointer",R)}_executeEvent(e,t){let r=this.targetMesh.getValue(e);this.meshUnderPointer.setValue(t.mesh,e);let i=t.out&&(t.out===r||rs(t.out,r));if(this.pointerId.setValue(t.pointerId,e),!i&&(t.mesh===r||rs(t.mesh,r)))return this._execute(e),!this.config?.stopPropagation;return!0}_getReferencedMesh(e){return this.targetMesh.getValue(e)}_preparePendingTasks(e){}_cancelPendingTasks(e){}getClassName(){return"FlowGraphPointerOverEventBlock"}}var s=!1;function J_(){if(s)return;s=!0,o("FlowGraphPointerOverEventBlock",K_)}
export{K_,J_};

//# debugId=FF98FEAA5151FF9364756E2164756E21
//# sourceMappingURL=site-vmy5mkz6.js.map
