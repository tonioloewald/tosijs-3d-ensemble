import{je}from"./site-2c72r6tm.js";import{R,Qe}from"./site-xchmwwe1.js";import{o}from"./site-hckmh010.js";class d_ extends je{constructor(t){super(t);this.body=this.registerDataInput("body",R),this.force=this.registerDataInput("force",Qe),this.location=this.registerDataInput("location",Qe)}_execute(t,a){let e=this.body.getValue(t);if(!e){this._reportError(t,"No physics body provided"),this.out._activateSignal(t);return}let i=this.force.getValue(t),s=this.location.getValue(t);e.applyForce(i,s),this.out._activateSignal(t)}getClassName(){return"FlowGraphApplyForceBlock"}}var r=!1;function p_(){if(r)return;r=!0,o("FlowGraphApplyForceBlock",d_)}
export{d_,p_};

//# debugId=0E485287F308973E64756E2164756E21
//# sourceMappingURL=site-afeq97rv.js.map
