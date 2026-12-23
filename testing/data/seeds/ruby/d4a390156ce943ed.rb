      -> {
        eval("m (1, 2)")
      }.should.raise(SyntaxError)

      -> {
        eval("m (1, 2, 3)")
      }.should.raise(SyntaxError)
