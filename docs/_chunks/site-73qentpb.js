import{be}from"./site-m9r7enxn.js";import{A,F,Qe}from"./site-gaychhwy.js";import{o}from"./site-g0ddn2sr.js";class Zm extends be{constructor(s){super(s);this.body=this.registerDataInput("body",A),this.mass=this.registerDataOutput("mass",F),this.centerOfMass=this.registerDataOutput("centerOfMass",Qe),this.inertia=this.registerDataOutput("inertia",Qe)}_updateOutputs(s){let t=this.body.getValue(s);if(!t)return;let e=t.getMassProperties();if(e.mass!==void 0)this.mass.setValue(e.mass,s);if(e.centerOfMass)this.centerOfMass.setValue(e.centerOfMass,s);if(e.inertia)this.inertia.setValue(e.inertia,s)}getClassName(){return"FlowGraphGetPhysicsMassPropertiesBlock"}}var r=!1;function Km(){if(r)return;r=!0,o("FlowGraphGetPhysicsMassPropertiesBlock",Zm)}
export{Zm,Km};

//# debugId=4C4BBB7C2676F32C64756E2164756E21
//# sourceMappingURL=site-73qentpb.js.map
