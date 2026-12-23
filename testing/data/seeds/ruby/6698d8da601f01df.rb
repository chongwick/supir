    h = { a: 1, b: 1 }
    override_key = h.keys.last
    h.invert[1].should == override_key
