import{je}from"./site-m9r7enxn.js";import{A,Qe}from"./site-gaychhwy.js";import{o}from"./site-g0ddn2sr.js";class mg extends je{constructor(t){super(t);this.body=this.registerDataInput("body",A),this.impulse=this.registerDataInput("impulse",Qe),this.location=this.registerDataInput("location",Qe)}_execute(t,r){let e=this.body.getValue(t);if(!e){this._reportError(t,"No physics body provided"),this.out._activateSignal(t);return}let s=this.impulse.getValue(t),l=this.location.getValue(t);e.applyImpulse(s,l),this.out._activateSignal(t)}getClassName(){return"FlowGraphApplyImpulseBlock"}}var i=!1;function gg(){if(i)return;i=!0,o("FlowGraphApplyImpulseBlock",mg)}
export{mg,gg};

//# debugId=F5DA661325FAF8F464756E2164756E21
//# sourceMappingURL=site-b5snvkxr.js.map
