    h = Hash.new(1)
    h.reject { false }.default.should == nil
    h[:a] = 1
    h.reject { false }.default.should == nil
