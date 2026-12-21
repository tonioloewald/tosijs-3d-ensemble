import{be}from"./site-2c72r6tm.js";import{R,hi}from"./site-xchmwwe1.js";import{_e}from"./site-468nj35s.js";import{o}from"./site-hckmh010.js";class n_ extends be{constructor(e){super(e);this.config=e,this.object=this.registerDataInput("object",R),this.array=this.registerDataInput("array",R),this.index=this.registerDataOutput("index",hi,new _e(-1))}_updateOutputs(e){let i=this.object.getValue(e),t=this.array.getValue(e);if(t)this.index.setValue(new _e(t.indexOf(i)),e)}serialize(e){super.serialize(e)}getClassName(){return"FlowGraphIndexOfBlock"}}var r=!1;function o_(){if(r)return;r=!0,o("FlowGraphIndexOfBlock",n_)}
export{n_,o_};

//# debugId=64140AA5F998F96E64756E2164756E21
//# sourceMappingURL=site-wnh8574m.js.map
