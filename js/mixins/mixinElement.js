'use strict';
(function () {

  const mixinElement = inst => {
    Object.defineProperty(inst, 'element', {
      get(){return this.elRoot;}
    })
  }

  $export({ mixinLogs });
})();
