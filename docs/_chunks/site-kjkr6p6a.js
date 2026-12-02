import{Ye}from"./site-y2pdn8y9.js";import{R,F}from"./site-qj82jh99.js";import{o}from"./site-gpsp10qn.js";class Vm extends Ye{constructor(t){super(t);this.body=this.registerDataInput("body",R),this.motionType=this.registerDataInput("motionType",F,2)}_execute(t,r){let e=this.body.getValue(t);if(!e){this._reportError(t,"No physics body provided"),this.out._activateSignal(t);return}e.setMotionType(this.motionType.getValue(t)),this.out._activateSignal(t)}getClassName(){return"FlowGraphSetPhysicsMotionTypeBlock"}}var i=!1;function zm(){if(i)return;i=!0,o("FlowGraphSetPhysicsMotionTypeBlock",Vm)}
export{Vm,zm};

//# debugId=E182702C3F50672964756E2164756E21
//# sourceMappingURL=site-kjkr6p6a.js.map
