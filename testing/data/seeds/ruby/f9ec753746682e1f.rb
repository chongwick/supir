    0.75.should == 0.75
    -> { eval(".75")  }.should.raise(SyntaxError)
    -> { eval("-.75") }.should.raise(SyntaxError)
