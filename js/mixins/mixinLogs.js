'use strict';
(function () {

  const mixinLogs = inst => {
    const ctx = {};

    inst.prototype.log = function(...args){
      console.log(`${inst.name}::`, ...args);
      return ctx;
    };

    inst.prototype.descr = function(describe, ...args ) {
      this.log(`** ${describe} **${args.length ? ':' : ''}`, ...args)
      return ctx;
    };

    inst.prototype.method = function(method, ...args) {
      this.log(`${method}()${args.length ? ':' : ''}`, ...args)
      return ctx;
    };


    ctx.log    = inst.prototype.log;
    ctx.descr  = inst.prototype.descr;
    ctx.method = inst.prototype.method;
  }

  $export({ mixinLogs });
})();
