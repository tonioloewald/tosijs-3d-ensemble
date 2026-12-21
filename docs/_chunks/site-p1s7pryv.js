function Md(t){if(!t)return null;if(typeof t==="string")return t;if(typeof t.play==="function")return null;let n=t.name;return typeof n==="string"?n:null}function fs(t,n){if(n&&typeof n.play==="function")return n;let o=Md(n);return o!==null?t.configuration.coordinator.getSoundAsset(o):null}
export{Md,fs};

//# debugId=AD521348A8D09B5864756E2164756E21
//# sourceMappingURL=site-p1s7pryv.js.map
