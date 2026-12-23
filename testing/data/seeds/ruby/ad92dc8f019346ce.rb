    m = Module.new {
      x = Module.new {def qux;end}
      refine(x) {def qux;end}
      break x
    }
    extend m
    meth = method(:qux)
    assert_equal m, meth.owner
    assert_equal :qux, meth.name
