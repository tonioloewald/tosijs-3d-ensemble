import{Ke}from"./site-fxscyhfm.js";import{R,Je}from"./site-2ej4p9gq.js";import{o}from"./site-73szdbrm.js";class Rg extends Ke{constructor(t){super(t);this.body=this.registerDataInput("body",R),this.impulse=this.registerDataInput("impulse",Je),this.location=this.registerDataInput("location",Je)}_execute(t,r){let e=this.body.getValue(t);if(!e){this._reportError(t,"No physics body provided"),this.out._activateSignal(t);return}let s=this.impulse.getValue(t),l=this.location.getValue(t);e.applyImpulse(s,l),this.out._activateSignal(t)}getClassName(){return"FlowGraphApplyImpulseBlock"}}var i=!1;function Ag(){if(i)return;i=!0,o("FlowGraphApplyImpulseBlock",Rg)}
export{Rg,Ag};

//# debugId=B9D38400303CA26E64756E2164756E21
//# sourceMappingURL=site-3x1dryy6.js.map
