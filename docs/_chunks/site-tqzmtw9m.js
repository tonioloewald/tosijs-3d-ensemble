import{je}from"./site-6a2b5k0m.js";import{R,F}from"./site-s4cb0bgv.js";import{o}from"./site-8c7vjb6c.js";class Xm extends je{constructor(t){super(t);this.body=this.registerDataInput("body",R),this.motionType=this.registerDataInput("motionType",F,2)}_execute(t,r){let e=this.body.getValue(t);if(!e){this._reportError(t,"No physics body provided"),this.out._activateSignal(t);return}e.setMotionType(this.motionType.getValue(t)),this.out._activateSignal(t)}getClassName(){return"FlowGraphSetPhysicsMotionTypeBlock"}}var i=!1;function $m(){if(i)return;i=!0,o("FlowGraphSetPhysicsMotionTypeBlock",Xm)}
export{Xm,$m};

//# debugId=1BEFF7DA680D3CD764756E2164756E21
//# sourceMappingURL=site-tqzmtw9m.js.map
