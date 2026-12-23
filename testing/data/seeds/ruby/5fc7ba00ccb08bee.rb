    h = Hash.new(1)
    h.transform_keys(&:succ).default.should == nil
    h[:a] = 1
    h.transform_keys(&:succ).default.should == nil
