function Id(t){if(!t)return null;if(typeof t==="string")return t;if(typeof t.play==="function")return null;let n=t.name;return typeof n==="string"?n:null}function hs(t,n){if(n&&typeof n.play==="function")return n;let o=Id(n);return o!==null?t.configuration.coordinator.getSoundAsset(o):null}
export{Id,hs};

//# debugId=1421DD53F8CAB7BC64756E2164756E21
//# sourceMappingURL=site-924nc1fb.js.map
