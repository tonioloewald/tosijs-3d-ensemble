import{Ke}from"./site-fxscyhfm.js";import{R,Je}from"./site-2ej4p9gq.js";import{o}from"./site-73szdbrm.js";class eg extends Ke{constructor(t){super(t);this.body=this.registerDataInput("body",R),this.velocity=this.registerDataInput("velocity",Je)}_execute(t,r){let e=this.body.getValue(t);if(!e){this._reportError(t,"No physics body provided"),this.out._activateSignal(t);return}e.setLinearVelocity(this.velocity.getValue(t)),this.out._activateSignal(t)}getClassName(){return"FlowGraphSetLinearVelocityBlock"}}var i=!1;function tg(){if(i)return;i=!0,o("FlowGraphSetLinearVelocityBlock",eg)}
export{eg,tg};

//# debugId=B5D9B735152008ED64756E2164756E21
//# sourceMappingURL=site-red323yw.js.map
