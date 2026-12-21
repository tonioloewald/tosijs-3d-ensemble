import{be}from"./site-6a2b5k0m.js";import{R,F,Qe}from"./site-s4cb0bgv.js";import{o}from"./site-8c7vjb6c.js";class Zm extends be{constructor(s){super(s);this.body=this.registerDataInput("body",R),this.mass=this.registerDataOutput("mass",F),this.centerOfMass=this.registerDataOutput("centerOfMass",Qe),this.inertia=this.registerDataOutput("inertia",Qe)}_updateOutputs(s){let t=this.body.getValue(s);if(!t)return;let e=t.getMassProperties();if(e.mass!==void 0)this.mass.setValue(e.mass,s);if(e.centerOfMass)this.centerOfMass.setValue(e.centerOfMass,s);if(e.inertia)this.inertia.setValue(e.inertia,s)}getClassName(){return"FlowGraphGetPhysicsMassPropertiesBlock"}}var r=!1;function Km(){if(r)return;r=!0,o("FlowGraphGetPhysicsMassPropertiesBlock",Zm)}
export{Zm,Km};

//# debugId=74B44A30F5FE336764756E2164756E21
//# sourceMappingURL=site-2s4002jq.js.map
