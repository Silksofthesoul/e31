'use strict';
(function () {
  const { mixinLogs } = $import(['mixinLogs']);

  class Scene {
    elRoot = null;
    childs = new Map();

    constructor(params = {}) {
      this.log('start');
    }

    addOnScene(name, params = {  }) {
      this.method('addOnScene', name, params);
      const { parent = null, position = 'afterbegin', } = params;
      const child = this.get(name);
      // if(!child) return null;
      const { element } = child;
      if(!parent || parent === 'scene') { 
        this.elRoot.insertAdjacentElement(position, element );
      } else {
        const pChild = this.get(parent);
        const {element: pEl} = pChild;
        pEl.insertAdjacentElement(position, element);
      }
    }

    append(name, child) {
      this.method('append', name, child);
      this.childs.set(name, child);
      return this;
    }
    get(name) { return this.childs.get(name); }

    render () {
      this.method('render');
      this.childs.forEach(child => child.render());
      return this;
    }

  }

  mixinLogs(Scene);

  $export({ Scene });
})();
