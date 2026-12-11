import{je}from"./site-m9r7enxn.js";import{A,Qe}from"./site-gaychhwy.js";import{o}from"./site-g0ddn2sr.js";class dg extends je{constructor(t){super(t);this.body=this.registerDataInput("body",A),this.force=this.registerDataInput("force",Qe),this.location=this.registerDataInput("location",Qe)}_execute(t,a){let e=this.body.getValue(t);if(!e){this._reportError(t,"No physics body provided"),this.out._activateSignal(t);return}let i=this.force.getValue(t),s=this.location.getValue(t);e.applyForce(i,s),this.out._activateSignal(t)}getClassName(){return"FlowGraphApplyForceBlock"}}var r=!1;function pg(){if(r)return;r=!0,o("FlowGraphApplyForceBlock",dg)}
export{dg,pg};

//# debugId=074CC48143311B8F64756E2164756E21
//# sourceMappingURL=site-mhwyj2sa.js.map
