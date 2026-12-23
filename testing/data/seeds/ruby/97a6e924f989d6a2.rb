    sym = "il était une fois".to_sym
    sym.encoding.should == Encoding::UTF_8
    sym.should.equal? :"il était une fois"
