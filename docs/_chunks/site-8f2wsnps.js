import{je}from"./site-6a2b5k0m.js";import{R,Qe}from"./site-s4cb0bgv.js";import{o}from"./site-8c7vjb6c.js";class mg extends je{constructor(t){super(t);this.body=this.registerDataInput("body",R),this.impulse=this.registerDataInput("impulse",Qe),this.location=this.registerDataInput("location",Qe)}_execute(t,r){let e=this.body.getValue(t);if(!e){this._reportError(t,"No physics body provided"),this.out._activateSignal(t);return}let s=this.impulse.getValue(t),l=this.location.getValue(t);e.applyImpulse(s,l),this.out._activateSignal(t)}getClassName(){return"FlowGraphApplyImpulseBlock"}}var i=!1;function gg(){if(i)return;i=!0,o("FlowGraphApplyImpulseBlock",mg)}
export{mg,gg};

//# debugId=A4D4C1C330799F3864756E2164756E21
//# sourceMappingURL=site-8f2wsnps.js.map
