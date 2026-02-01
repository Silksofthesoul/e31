'use strict';
(function () {
  const { Scene, Matrix,  rndInt, int } = $dep.import(['Scene', 'Matrix', 'rndInt', 'int']);


  const tiles = 'X│─┌┐└┘┼┬┴├┤'.split('');

  const scene = new Scene();

  function createMatrix() {
    // const width = Math.max(1, int(window.innerWidth / baseCellSize));
    // const height = Math.max(1, int(window.innerHeight / baseCellSize));
    const width = 2;
    const height = 2;
    const matrix = new Matrix({ width, height, tiles, scene});
    return matrix;
  }

  let matrix = null;


  // Инициализация сцены и матрицы
  matrix = createMatrix();

  scene
    .append('matrix', matrix)
    .render();
    // .loop();

})();
