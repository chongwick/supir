    -> {
      eval "specs.oneb(10, &l){ 42 }"
    }.should.raise(SyntaxError)
