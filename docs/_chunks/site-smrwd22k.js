import{be}from"./site-ywfdzccj.js";import{R,li}from"./site-7bnyqvg8.js";import{_e}from"./site-jq6cdk3w.js";import{o}from"./site-e03bk40a.js";class Jm extends be{constructor(e){super(e);this.config=e,this.object=this.registerDataInput("object",R),this.array=this.registerDataInput("array",R),this.index=this.registerDataOutput("index",li,new _e(-1))}_updateOutputs(e){let i=this.object.getValue(e),t=this.array.getValue(e);if(t)this.index.setValue(new _e(t.indexOf(i)),e)}serialize(e){super.serialize(e)}getClassName(){return"FlowGraphIndexOfBlock"}}var r=!1;function e_(){if(r)return;r=!0,o("FlowGraphIndexOfBlock",Jm)}
export{Jm,e_};

//# debugId=4BFED3E8BEBCA24464756E2164756E21
//# sourceMappingURL=site-smrwd22k.js.map
