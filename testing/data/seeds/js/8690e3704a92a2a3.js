assertTrue(1 in Array.prototype.reverse.call(
    {length:2, get 0(){delete this[0];}, 1: "b"}))
