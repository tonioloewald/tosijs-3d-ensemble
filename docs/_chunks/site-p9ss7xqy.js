import{je}from"./site-6a2b5k0m.js";import{R,Qe}from"./site-s4cb0bgv.js";import{o}from"./site-8c7vjb6c.js";class Wm extends je{constructor(t){super(t);this.body=this.registerDataInput("body",R),this.velocity=this.registerDataInput("velocity",Qe)}_execute(t,r){let e=this.body.getValue(t);if(!e){this._reportError(t,"No physics body provided"),this.out._activateSignal(t);return}e.setAngularVelocity(this.velocity.getValue(t)),this.out._activateSignal(t)}getClassName(){return"FlowGraphSetAngularVelocityBlock"}}var i=!1;function Hm(){if(i)return;i=!0,o("FlowGraphSetAngularVelocityBlock",Wm)}
export{Wm,Hm};

//# debugId=AC24961BBB03EF7F64756E2164756E21
//# sourceMappingURL=site-p9ss7xqy.js.map
