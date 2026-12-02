import{Ye}from"./site-y2pdn8y9.js";import{R,je}from"./site-qj82jh99.js";import{o}from"./site-gpsp10qn.js";class h_ extends Ye{constructor(t){super(t);this.body=this.registerDataInput("body",R),this.velocity=this.registerDataInput("velocity",je)}_execute(t,r){let e=this.body.getValue(t);if(!e){this._reportError(t,"No physics body provided"),this.out._activateSignal(t);return}e.setLinearVelocity(this.velocity.getValue(t)),this.out._activateSignal(t)}getClassName(){return"FlowGraphSetLinearVelocityBlock"}}var i=!1;function f_(){if(i)return;i=!0,o("FlowGraphSetLinearVelocityBlock",h_)}
export{h_,f_};

//# debugId=A1F8B488FADC4B9864756E2164756E21
//# sourceMappingURL=site-7s1621n1.js.map
