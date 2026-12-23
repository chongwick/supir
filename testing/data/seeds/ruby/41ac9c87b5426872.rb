    h = { a: 1, b: 2, c: 3 }
    h.keep_if { |k,v| false }.should.equal?(h)
    h.should == {}
