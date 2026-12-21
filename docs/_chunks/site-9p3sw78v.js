import{je}from"./site-2c72r6tm.js";import{R,Qe}from"./site-xchmwwe1.js";import{o}from"./site-hckmh010.js";class g_ extends je{constructor(t){super(t);this.body=this.registerDataInput("body",R),this.velocity=this.registerDataInput("velocity",Qe)}_execute(t,r){let e=this.body.getValue(t);if(!e){this._reportError(t,"No physics body provided"),this.out._activateSignal(t);return}e.setLinearVelocity(this.velocity.getValue(t)),this.out._activateSignal(t)}getClassName(){return"FlowGraphSetLinearVelocityBlock"}}var i=!1;function x_(){if(i)return;i=!0,o("FlowGraphSetLinearVelocityBlock",g_)}
export{g_,x_};

//# debugId=FF3F51849EDB45CB64756E2164756E21
//# sourceMappingURL=site-9p3sw78v.js.map
