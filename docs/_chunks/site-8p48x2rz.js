import{Ss,gi}from"./site-fxscyhfm.js";import{R,k}from"./site-2ej4p9gq.js";import{o}from"./site-73szdbrm.js";class mx extends gi{constructor(e){super(e);this.type="PointerOver",this.pointerId=this.registerDataOutput("pointerId",k),this.targetMesh=this.registerDataInput("targetMesh",R,e?.targetMesh),this.meshUnderPointer=this.registerDataOutput("meshUnderPointer",R)}_executeEvent(e,t){let r=this.targetMesh.getValue(e);this.meshUnderPointer.setValue(t.mesh,e);let i=t.out&&(t.out===r||Ss(t.out,r));if(this.pointerId.setValue(t.pointerId,e),!i&&(t.mesh===r||Ss(t.mesh,r)))return this._execute(e),!this.config?.stopPropagation;return!0}_getReferencedMesh(e){return this.targetMesh.getValue(e)}_preparePendingTasks(e){}_cancelPendingTasks(e){}getClassName(){return"FlowGraphPointerOverEventBlock"}}var s=!1;function _x(){if(s)return;s=!0,o("FlowGraphPointerOverEventBlock",mx)}
export{mx,_x};

//# debugId=4418136AF66DFC0264756E2164756E21
//# sourceMappingURL=site-8p48x2rz.js.map
