    r = {}
    h = { 1 => -1, 2 => -2, 3 => -3, 4 => -4 }
    h.each_key { |k| r[k] = k }.should.equal?(h)
    r.should == { 1 => 1, 2 => 2, 3 => 3, 4 => 4 }
