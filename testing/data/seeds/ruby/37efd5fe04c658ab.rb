      -> {
        eval("def m; redo; end")
      }.should.raise(SyntaxError)
