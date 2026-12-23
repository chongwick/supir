    h = Hash.new(1)
    h.except(:a).default.should == nil
    h[:a] = 1
    h.except(:a).default.should == nil
