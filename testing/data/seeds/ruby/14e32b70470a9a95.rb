    h = { a: 1, b: 2 }
    h.replace(c: -1, d: -2).should.equal?(h)
    h.should == { c: -1, d: -2 }
