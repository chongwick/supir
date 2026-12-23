    h = Hash.new(1)
    h.transform_values(&:succ).default.should == nil
    h[:a] = 1
    h.transform_values(&:succ).default.should == nil
