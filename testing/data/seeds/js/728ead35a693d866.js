var proxy = new Proxy({}, { getOwnPropertyDescriptor:function() {
  gc();
}});

function f() { this.x = 23; }
f.prototype = proxy;
new f();
new f();
