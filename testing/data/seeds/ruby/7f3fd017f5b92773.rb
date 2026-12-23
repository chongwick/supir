      -> {
        eval("class SetterEndless; def foo=(x) = x; end")
      }.should.raise(SyntaxError, /setter method cannot be defined in an endless method definition/)
      -> {
        eval("class SetterEndless; def []=(k, v) = v; end")
      }.should.raise(SyntaxError, /setter method cannot be defined in an endless method definition/)
