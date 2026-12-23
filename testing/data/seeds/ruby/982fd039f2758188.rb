    r = []
    h = { a: -5, b: -3, c: -2, d: -1, e: -1 }
    h.each_value { |v| r << v }.should.equal?(h)
    r.sort.should == [-5, -3, -2, -1, -1]
