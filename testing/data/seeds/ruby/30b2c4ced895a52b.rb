    -> {
      eval("_1 = 0")
    }.should.raise(SyntaxError, /_1 is reserved for numbered parameter/)
