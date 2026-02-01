(function() {
  const matrixRender = function(inst) {
    inst.prototype.render = function() {
      this.method('render');
    }
  };
  $export({matrixRender})
})();
