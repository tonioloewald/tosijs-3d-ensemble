import{Ke}from"./site-fxscyhfm.js";import{R,Je}from"./site-2ej4p9gq.js";import{o}from"./site-73szdbrm.js";class Cg extends Ke{constructor(t){super(t);this.body=this.registerDataInput("body",R),this.force=this.registerDataInput("force",Je),this.location=this.registerDataInput("location",Je)}_execute(t,a){let e=this.body.getValue(t);if(!e){this._reportError(t,"No physics body provided"),this.out._activateSignal(t);return}let i=this.force.getValue(t),s=this.location.getValue(t);e.applyForce(i,s),this.out._activateSignal(t)}getClassName(){return"FlowGraphApplyForceBlock"}}var r=!1;function Eg(){if(r)return;r=!0,o("FlowGraphApplyForceBlock",Cg)}
export{Cg,Eg};

//# debugId=266F14F9AEC221DA64756E2164756E21
//# sourceMappingURL=site-js2e6h0e.js.map
