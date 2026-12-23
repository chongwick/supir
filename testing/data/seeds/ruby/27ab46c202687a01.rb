    h = { a: 1, b: 2, c: 3, d: 4 }
    h.delete_if { |k,v| v % 2 == 1 }.should.equal?(h)
    h.should == { b: 2, d: 4 }
