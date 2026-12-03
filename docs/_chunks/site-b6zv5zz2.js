import{Ye}from"./site-ywfdzccj.js";import{R,je}from"./site-7bnyqvg8.js";import{o}from"./site-e03bk40a.js";class Fm extends Ye{constructor(t){super(t);this.body=this.registerDataInput("body",R),this.velocity=this.registerDataInput("velocity",je)}_execute(t,r){let e=this.body.getValue(t);if(!e){this._reportError(t,"No physics body provided"),this.out._activateSignal(t);return}e.setAngularVelocity(this.velocity.getValue(t)),this.out._activateSignal(t)}getClassName(){return"FlowGraphSetAngularVelocityBlock"}}var i=!1;function km(){if(i)return;i=!0,o("FlowGraphSetAngularVelocityBlock",Fm)}
export{Fm,km};

//# debugId=B05BAD57EC9E33E864756E2164756E21
//# sourceMappingURL=site-b6zv5zz2.js.map
