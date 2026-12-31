import{Fu,Cd,ku}from"./site-m4dn7bvd.js";import{Ua}from"./site-dtpxgt33.js";class h1{constructor(){this.supportCascades=!1}loadCubeData(o,e,s,l,a){if(Array.isArray(o))return;let n=Fu(o);if(n){e.width=n.width,e.height=n.width;try{Ua(),ku(e,n),Cd(e,o,n).then(()=>{if(e.isReady=!0,e.onLoadedObservable.notifyObservers(e),e.onLoadedObservable.clear(),l)l()},(i)=>{a?.("Can not upload environment levels",i)})}catch(i){a?.("Can not upload environment file",i)}}else if(a)a("Can not parse the environment file",null)}loadData(){throw".env not supported in 2d."}}
export{h1};

//# debugId=AE81F4B3E0A69D8E64756E2164756E21
//# sourceMappingURL=site-hm97kmc9.js.map
