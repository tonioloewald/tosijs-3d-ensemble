import{Ye}from"./site-0qcp10b6.js";import{R,F}from"./site-k39ttcq6.js";import{o}from"./site-wb5mhmd7.js";class Vm extends Ye{constructor(t){super(t);this.body=this.registerDataInput("body",R),this.motionType=this.registerDataInput("motionType",F,2)}_execute(t,r){let e=this.body.getValue(t);if(!e){this._reportError(t,"No physics body provided"),this.out._activateSignal(t);return}e.setMotionType(this.motionType.getValue(t)),this.out._activateSignal(t)}getClassName(){return"FlowGraphSetPhysicsMotionTypeBlock"}}var i=!1;function zm(){if(i)return;i=!0,o("FlowGraphSetPhysicsMotionTypeBlock",Vm)}
export{Vm,zm};

//# debugId=E182702C3F50672964756E2164756E21
//# sourceMappingURL=site-9dp7wpmc.js.map
