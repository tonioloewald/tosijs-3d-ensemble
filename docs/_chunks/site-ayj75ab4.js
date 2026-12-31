import{Ke}from"./site-fxscyhfm.js";import{R,k}from"./site-2ej4p9gq.js";import{o}from"./site-73szdbrm.js";class sg extends Ke{constructor(t){super(t);this.body=this.registerDataInput("body",R),this.motionType=this.registerDataInput("motionType",k,2)}_execute(t,r){let e=this.body.getValue(t);if(!e){this._reportError(t,"No physics body provided"),this.out._activateSignal(t);return}e.setMotionType(this.motionType.getValue(t)),this.out._activateSignal(t)}getClassName(){return"FlowGraphSetPhysicsMotionTypeBlock"}}var i=!1;function ng(){if(i)return;i=!0,o("FlowGraphSetPhysicsMotionTypeBlock",sg)}
export{sg,ng};

//# debugId=928E6720E62EFFFF64756E2164756E21
//# sourceMappingURL=site-ayj75ab4.js.map
