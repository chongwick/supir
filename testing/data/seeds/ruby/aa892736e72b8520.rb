    h = Hash.new(1)
    h.slice(:a).default.should == nil
    h[:a] = 1
    h.slice(:a).default.should == nil
