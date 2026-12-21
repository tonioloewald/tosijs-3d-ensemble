import{je}from"./site-2c72r6tm.js";import{R,F}from"./site-xchmwwe1.js";import{o}from"./site-hckmh010.js";class Xm extends je{constructor(t){super(t);this.body=this.registerDataInput("body",R),this.motionType=this.registerDataInput("motionType",F,2)}_execute(t,r){let e=this.body.getValue(t);if(!e){this._reportError(t,"No physics body provided"),this.out._activateSignal(t);return}e.setMotionType(this.motionType.getValue(t)),this.out._activateSignal(t)}getClassName(){return"FlowGraphSetPhysicsMotionTypeBlock"}}var i=!1;function $m(){if(i)return;i=!0,o("FlowGraphSetPhysicsMotionTypeBlock",Xm)}
export{Xm,$m};

//# debugId=1BEFF7DA680D3CD764756E2164756E21
//# sourceMappingURL=site-9d9v5gcc.js.map
