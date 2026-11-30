import{be}from"./site-0qcp10b6.js";import{R,F,je}from"./site-k39ttcq6.js";import{o}from"./site-wb5mhmd7.js";class Xm extends be{constructor(s){super(s);this.body=this.registerDataInput("body",R),this.mass=this.registerDataOutput("mass",F),this.centerOfMass=this.registerDataOutput("centerOfMass",je),this.inertia=this.registerDataOutput("inertia",je)}_updateOutputs(s){let t=this.body.getValue(s);if(!t)return;let e=t.getMassProperties();if(e.mass!==void 0)this.mass.setValue(e.mass,s);if(e.centerOfMass)this.centerOfMass.setValue(e.centerOfMass,s);if(e.inertia)this.inertia.setValue(e.inertia,s)}getClassName(){return"FlowGraphGetPhysicsMassPropertiesBlock"}}var r=!1;function $m(){if(r)return;r=!0,o("FlowGraphGetPhysicsMassPropertiesBlock",Xm)}
export{Xm,$m};

//# debugId=54EC86C6EAD5CB2D64756E2164756E21
//# sourceMappingURL=site-c1tvbeam.js.map
