function CleanUp() {}
const registry = new FinalizationRegistry(CleanUp);
let target = {};
let unreg_token = {};
registry.register(target, undefined, unreg_token);
for(let i=0; i<2; i++)
  Object.assign(unreg_token, {});
target = undefined;
gc();
