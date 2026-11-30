import{be,ro,ni}from"./site-0qcp10b6.js";import{R}from"./site-k39ttcq6.js";import{o}from"./site-wb5mhmd7.js";class r_ extends be{constructor(e){super(e);this.config=e,this._inputCases=new Map,this.case=this.registerDataInput("case",R,NaN),this.default=this.registerDataInput("default",R),this.value=this.registerDataOutput("value",R);let s=this.config.cases||[];for(let t of s){if(t=ni(t),this.config.treatCasesAsIntegers){if(t=t|0,this._inputCases.has(t))return}this._inputCases.set(t,this.registerDataInput(`in_${t}`,R))}}_updateOutputs(e){let s=this.case.getValue(e),t;if(ro(s))t=this._getOutputValueForCase(ni(s),e);if(!t)t=this.default.getValue(e);this.value.setValue(t,e)}_getOutputValueForCase(e,s){return this._inputCases.get(e)?.getValue(s)}getClassName(){return"FlowGraphDataSwitchBlock"}}var a=!1;function s_(){if(a)return;a=!0,o("FlowGraphDataSwitchBlock",r_)}
export{r_,s_};

//# debugId=EA7213E53391991964756E2164756E21
//# sourceMappingURL=site-x7s42mq2.js.map
