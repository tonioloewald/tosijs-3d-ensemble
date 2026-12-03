import{be}from"./site-ywfdzccj.js";import{R,F,je}from"./site-7bnyqvg8.js";import{o}from"./site-e03bk40a.js";class $m extends be{constructor(s){super(s);this.body=this.registerDataInput("body",R),this.mass=this.registerDataOutput("mass",F),this.centerOfMass=this.registerDataOutput("centerOfMass",je),this.inertia=this.registerDataOutput("inertia",je)}_updateOutputs(s){let t=this.body.getValue(s);if(!t)return;let e=t.getMassProperties();if(e.mass!==void 0)this.mass.setValue(e.mass,s);if(e.centerOfMass)this.centerOfMass.setValue(e.centerOfMass,s);if(e.inertia)this.inertia.setValue(e.inertia,s)}getClassName(){return"FlowGraphGetPhysicsMassPropertiesBlock"}}var r=!1;function Xm(){if(r)return;r=!0,o("FlowGraphGetPhysicsMassPropertiesBlock",$m)}
export{$m,Xm};

//# debugId=C71B7AC258366E5E64756E2164756E21
//# sourceMappingURL=site-fe74dr63.js.map
