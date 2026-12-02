import{Ye}from"./site-y2pdn8y9.js";import{R,je}from"./site-qj82jh99.js";import{o}from"./site-gpsp10qn.js";class a_ extends Ye{constructor(t){super(t);this.body=this.registerDataInput("body",R),this.force=this.registerDataInput("force",je),this.location=this.registerDataInput("location",je)}_execute(t,a){let e=this.body.getValue(t);if(!e){this._reportError(t,"No physics body provided"),this.out._activateSignal(t);return}let i=this.force.getValue(t),s=this.location.getValue(t);e.applyForce(i,s),this.out._activateSignal(t)}getClassName(){return"FlowGraphApplyForceBlock"}}var r=!1;function l_(){if(r)return;r=!0,o("FlowGraphApplyForceBlock",a_)}
export{a_,l_};

//# debugId=F88F4AE4BF145D1B64756E2164756E21
//# sourceMappingURL=site-ykt3mbqv.js.map
