      -> {
        eval("def m; next; end")
      }.should.raise(SyntaxError)
