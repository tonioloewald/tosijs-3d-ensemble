import{Te}from"./site-fxscyhfm.js";import{R,k,Je}from"./site-2ej4p9gq.js";import{o}from"./site-73szdbrm.js";class ug extends Te{constructor(s){super(s);this.body=this.registerDataInput("body",R),this.mass=this.registerDataOutput("mass",k),this.centerOfMass=this.registerDataOutput("centerOfMass",Je),this.inertia=this.registerDataOutput("inertia",Je)}_updateOutputs(s){let t=this.body.getValue(s);if(!t)return;let e=t.getMassProperties();if(e.mass!==void 0)this.mass.setValue(e.mass,s);if(e.centerOfMass)this.centerOfMass.setValue(e.centerOfMass,s);if(e.inertia)this.inertia.setValue(e.inertia,s)}getClassName(){return"FlowGraphGetPhysicsMassPropertiesBlock"}}var r=!1;function hg(){if(r)return;r=!0,o("FlowGraphGetPhysicsMassPropertiesBlock",ug)}
export{ug,hg};

//# debugId=2EBC75C99175E35864756E2164756E21
//# sourceMappingURL=site-w2t0y2hq.js.map
