    h = { a: 1.0, b: 1 }
    i = h.invert
    i[1.0].should == :a
    i[1].should == :b
