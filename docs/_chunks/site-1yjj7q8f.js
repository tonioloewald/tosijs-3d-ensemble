import{rs,ai}from"./site-p8p1gzf6.js";import{A,F}from"./site-gaychhwy.js";import{o}from"./site-g0ddn2sr.js";class s_ extends ai{constructor(e){super(e);this.type="PointerOver",this.pointerId=this.registerDataOutput("pointerId",F),this.targetMesh=this.registerDataInput("targetMesh",A,e?.targetMesh),this.meshUnderPointer=this.registerDataOutput("meshUnderPointer",A)}_executeEvent(e,t){let r=this.targetMesh.getValue(e);this.meshUnderPointer.setValue(t.mesh,e);let i=t.out&&(t.out===r||rs(t.out,r));if(this.pointerId.setValue(t.pointerId,e),!i&&(t.mesh===r||rs(t.mesh,r)))return this._execute(e),!this.config?.stopPropagation;return!0}_getReferencedMesh(e){return this.targetMesh.getValue(e)}_preparePendingTasks(e){}_cancelPendingTasks(e){}getClassName(){return"FlowGraphPointerOverEventBlock"}}var s=!1;function n_(){if(s)return;s=!0,o("FlowGraphPointerOverEventBlock",s_)}
export{s_,n_};

//# debugId=13875CB7E923519C64756E2164756E21
//# sourceMappingURL=site-1yjj7q8f.js.map
