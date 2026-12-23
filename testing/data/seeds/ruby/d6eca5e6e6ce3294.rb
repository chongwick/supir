    -> {
      eval("def m; break; end")
    }.should.raise(SyntaxError)
