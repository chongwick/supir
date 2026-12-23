if (typeof WebAssembly !== "undefined")
    throw new Error("WebAssembly should not be exposed");
if (typeof SharedArrayBuffer !== "undefined")
    throw new Error("SharedArrayBuffer should not be exposed");
if ($vm.useJIT())
    throw new Error("JIT should be disabled");
