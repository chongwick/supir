    -> {
      eval("-> { _1; -> { _2 } }")
    }.should.raise(SyntaxError, /numbered parameter is already used in/m)
