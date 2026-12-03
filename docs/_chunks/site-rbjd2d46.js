import{Ye}from"./site-ywfdzccj.js";import{R,je}from"./site-7bnyqvg8.js";import{o}from"./site-e03bk40a.js";class c_ extends Ye{constructor(t){super(t);this.body=this.registerDataInput("body",R),this.impulse=this.registerDataInput("impulse",je),this.location=this.registerDataInput("location",je)}_execute(t,r){let e=this.body.getValue(t);if(!e){this._reportError(t,"No physics body provided"),this.out._activateSignal(t);return}let s=this.impulse.getValue(t),l=this.location.getValue(t);e.applyImpulse(s,l),this.out._activateSignal(t)}getClassName(){return"FlowGraphApplyImpulseBlock"}}var i=!1;function u_(){if(i)return;i=!0,o("FlowGraphApplyImpulseBlock",c_)}
export{c_,u_};

//# debugId=F6D469EE97CC07BF64756E2164756E21
//# sourceMappingURL=site-rbjd2d46.js.map
