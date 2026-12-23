    sym = "foobar".b.to_sym
    sym.encoding.should == Encoding::US_ASCII
    sym.should.equal? :"foobar"
