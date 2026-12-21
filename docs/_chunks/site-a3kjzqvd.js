import{je}from"./site-6a2b5k0m.js";import{R,Qe}from"./site-s4cb0bgv.js";import{o}from"./site-8c7vjb6c.js";class _g extends je{constructor(t){super(t);this.body=this.registerDataInput("body",R),this.velocity=this.registerDataInput("velocity",Qe)}_execute(t,r){let e=this.body.getValue(t);if(!e){this._reportError(t,"No physics body provided"),this.out._activateSignal(t);return}e.setLinearVelocity(this.velocity.getValue(t)),this.out._activateSignal(t)}getClassName(){return"FlowGraphSetLinearVelocityBlock"}}var i=!1;function xg(){if(i)return;i=!0,o("FlowGraphSetLinearVelocityBlock",_g)}
export{_g,xg};

//# debugId=E739E7372339BDE964756E2164756E21
//# sourceMappingURL=site-a3kjzqvd.js.map
