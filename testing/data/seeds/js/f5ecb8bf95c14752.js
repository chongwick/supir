function f(x) {return {...x,b:2}};
let o={a:1}

// Ensure the clone ic does not generate detached maps.

assertTrue(__native_HaveSameMap(f(o), f(o)));
assertTrue(__native_HaveSameMap(f(o), f(o)));
assertTrue(__native_HaveSameMap(f(o), f(o)));
assertTrue(__native_HaveSameMap(f(o), f(o)));

assertTrue(__native_HaveSameMap({...o},{...o}));
assertTrue(__native_HaveSameMap({...o},{...o}));
assertTrue(__native_HaveSameMap({...o},{...o}));
assertTrue(__native_HaveSameMap({...o},{...o}));
assertTrue(__native_HaveSameMap({...o},{...o}));
