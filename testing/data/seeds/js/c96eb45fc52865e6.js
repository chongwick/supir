let global = new WebAssembly.Global({value: 'i32'}, 0);
Sandbox.corruptObjectField(global, 'raw_type', 0xcd);
let crash = global.valueOf();
