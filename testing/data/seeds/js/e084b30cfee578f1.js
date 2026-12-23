function f() { with ({}) { return (()=>this)() } }
var o = {}
assertEquals(o, f.call(o))
