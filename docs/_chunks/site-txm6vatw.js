import{je}from"./site-6a2b5k0m.js";import{R,Qe}from"./site-s4cb0bgv.js";import{o}from"./site-8c7vjb6c.js";class dg extends je{constructor(t){super(t);this.body=this.registerDataInput("body",R),this.force=this.registerDataInput("force",Qe),this.location=this.registerDataInput("location",Qe)}_execute(t,a){let e=this.body.getValue(t);if(!e){this._reportError(t,"No physics body provided"),this.out._activateSignal(t);return}let i=this.force.getValue(t),s=this.location.getValue(t);e.applyForce(i,s),this.out._activateSignal(t)}getClassName(){return"FlowGraphApplyForceBlock"}}var r=!1;function pg(){if(r)return;r=!0,o("FlowGraphApplyForceBlock",dg)}
export{dg,pg};

//# debugId=FC3C1AC132E2150464756E2164756E21
//# sourceMappingURL=site-txm6vatw.js.map
