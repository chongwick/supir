const source = "function f() {}";
externalizeString(source);
eval(source);

// Keep main thread alive to allow background thread to run
const start = Date.now();
while(Date.now() - start < 1000) {}
