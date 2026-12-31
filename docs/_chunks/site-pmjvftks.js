import{Te,Fo,_i}from"./site-fxscyhfm.js";import{R}from"./site-2ej4p9gq.js";import{o}from"./site-73szdbrm.js";class bg extends Te{constructor(e){super(e);this.config=e,this._inputCases=new Map,this.case=this.registerDataInput("case",R,NaN),this.default=this.registerDataInput("default",R),this.value=this.registerDataOutput("value",R);let s=this.config.cases||[];for(let t of s){if(t=_i(t),this.config.treatCasesAsIntegers){if(t=t|0,this._inputCases.has(t))return}this._inputCases.set(t,this.registerDataInput(`in_${t}`,R))}}_updateOutputs(e){let s=this.case.getValue(e),t;if(Fo(s))t=this._getOutputValueForCase(_i(s),e);if(!t)t=this.default.getValue(e);this.value.setValue(t,e)}_getOutputValueForCase(e,s){return this._inputCases.get(e)?.getValue(s)}getClassName(){return"FlowGraphDataSwitchBlock"}}var a=!1;function Sg(){if(a)return;a=!0,o("FlowGraphDataSwitchBlock",bg)}
export{bg,Sg};

//# debugId=6A74066C26A4643964756E2164756E21
//# sourceMappingURL=site-pmjvftks.js.map
