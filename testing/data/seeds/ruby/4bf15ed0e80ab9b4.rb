      -> {
        eval "def foo(bar = bar)
          bar
        end"
      }.should.raise(SyntaxError)
