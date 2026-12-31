import{Ke}from"./site-fxscyhfm.js";import{R,Je}from"./site-2ej4p9gq.js";import{o}from"./site-73szdbrm.js";class ig extends Ke{constructor(t){super(t);this.body=this.registerDataInput("body",R),this.velocity=this.registerDataInput("velocity",Je)}_execute(t,r){let e=this.body.getValue(t);if(!e){this._reportError(t,"No physics body provided"),this.out._activateSignal(t);return}e.setAngularVelocity(this.velocity.getValue(t)),this.out._activateSignal(t)}getClassName(){return"FlowGraphSetAngularVelocityBlock"}}var i=!1;function rg(){if(i)return;i=!0,o("FlowGraphSetAngularVelocityBlock",ig)}
export{ig,rg};

//# debugId=26B82438EBD6EF0364756E2164756E21
//# sourceMappingURL=site-tj5f9m7e.js.map
