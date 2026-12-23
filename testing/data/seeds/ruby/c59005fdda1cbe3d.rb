    h = { a: 1, b: 2, c: 3 }
    h.delete_if { |k,v| true }.should.equal?(h)
    h.should == {}
