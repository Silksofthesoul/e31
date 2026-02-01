(function() {
  const matrixElements = function(inst) {
    inst.prototype.elRoot = null;
    inst.prototype.initElements = function() {
      this.method('initElements');
      this.elRoot = document.createElement('div');
      this.scene.addOnScene('matrix');
    }

    Object.defineProperty(inst, 'element', {
      get() {return this.elRoot;}
    });
  };
  $export({matrixElements})
})();
