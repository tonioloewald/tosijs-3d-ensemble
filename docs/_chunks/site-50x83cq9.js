import{Hc,yf,Xc}from"./site-w2tzzwcg.js";import{la}from"./site-1r01az85.js";class qT{constructor(){this.supportCascades=!1}loadCubeData(o,e,s,l,a){if(Array.isArray(o))return;let n=Hc(o);if(n){e.width=n.width,e.height=n.width;try{la(),Xc(e,n),yf(e,o,n).then(()=>{if(e.isReady=!0,e.onLoadedObservable.notifyObservers(e),e.onLoadedObservable.clear(),l)l()},(i)=>{a?.("Can not upload environment levels",i)})}catch(i){a?.("Can not upload environment file",i)}}else if(a)a("Can not parse the environment file",null)}loadData(){throw".env not supported in 2d."}}
export{qT};

//# debugId=1BD5FBCEA76C835364756E2164756E21
//# sourceMappingURL=site-50x83cq9.js.map
