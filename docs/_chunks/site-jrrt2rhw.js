import{je}from"./site-2c72r6tm.js";import{R,Qe}from"./site-xchmwwe1.js";import{o}from"./site-hckmh010.js";class m_ extends je{constructor(t){super(t);this.body=this.registerDataInput("body",R),this.impulse=this.registerDataInput("impulse",Qe),this.location=this.registerDataInput("location",Qe)}_execute(t,r){let e=this.body.getValue(t);if(!e){this._reportError(t,"No physics body provided"),this.out._activateSignal(t);return}let s=this.impulse.getValue(t),l=this.location.getValue(t);e.applyImpulse(s,l),this.out._activateSignal(t)}getClassName(){return"FlowGraphApplyImpulseBlock"}}var i=!1;function __(){if(i)return;i=!0,o("FlowGraphApplyImpulseBlock",m_)}
export{m_,__};

//# debugId=BF45675DB339AC5664756E2164756E21
//# sourceMappingURL=site-jrrt2rhw.js.map
