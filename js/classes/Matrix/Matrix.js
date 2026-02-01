'use strict';
(function () {
  const { mixinLogs, mixinElement      } = $import($sp`mixinLogs mixinElement`);
  const { matrixRender, matrixElements } = $import(['matrixRender', 'matrixElements']);

  class Matrix {
    childs = [];
    elRoot = null;
    scene = null;

    constructor(params = {}) {
      this.log('start', params);
      const { scene } = params;
      this.scene = scene;
      this.initElements();
    }
  }

  // common
  mixinLogs(Matrix);
  mixinElement(Matrix);

  // matrix
  matrixRender(Matrix);
  matrixElements(Matrix);

  $export({ Matrix });
})();
