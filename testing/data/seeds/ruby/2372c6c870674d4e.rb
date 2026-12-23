    h = Hash.new(1)
    h.invert.default.should == nil
    h[:a] = 1
    h.invert.default.should == nil
