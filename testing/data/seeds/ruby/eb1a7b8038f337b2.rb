    h = Hash.new(1)
    h.merge(b: 1, d: 2).default.should == 1
