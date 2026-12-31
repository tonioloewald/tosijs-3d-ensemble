function Op(t){if(!t)return null;if(typeof t==="string")return t;if(typeof t.play==="function")return null;let n=t.name;return typeof n==="string"?n:null}function Ps(t,n){if(n&&typeof n.play==="function")return n;let o=Op(n);return o!==null?t.configuration.coordinator.getSoundAsset(o):null}
export{Op,Ps};

//# debugId=0D194D544D389D2964756E2164756E21
//# sourceMappingURL=site-aw3hvqfv.js.map
