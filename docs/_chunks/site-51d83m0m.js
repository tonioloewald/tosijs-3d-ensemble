function fn(r,e){let n=r._getGlobalContextVariable("animationGroupObserverSets",new Map),o=n.get(e.uniqueId);if(!o)return;return e.onAnimationGroupEndObservable.remove(o.groupEnd),e.onAnimationEndObservable.remove(o.animationEnd),e.onAnimationLoopObservable.remove(o.animationLoop),e.onAnimationGroupLoopObservable.remove(o.groupLoop),n.delete(e.uniqueId),r._setGlobalContextVariable("animationGroupObserverSets",n),o.block}
export{fn};

//# debugId=1A87E845B2030F4164756E2164756E21
//# sourceMappingURL=site-51d83m0m.js.map
