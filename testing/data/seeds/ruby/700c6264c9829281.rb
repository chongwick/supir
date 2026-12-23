    -> {
      eval <<~CODE
        _1 = 0
        proc { _1 }.call("a").should == 0
      CODE
    }.should.raise(SyntaxError, /_1 is reserved for numbered parameter/)
