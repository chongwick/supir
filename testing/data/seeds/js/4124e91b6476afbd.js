Object.defineProperty({},"foo",{set:function(){},configurable:false});
Object.defineProperty({},"foo",{get:function(){},configurable:false});

// Define a data property under the same name.
Object.defineProperty({},"foo",{});
