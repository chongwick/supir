    hash = Hash.new(1)
    Hash[hash].default.should == nil
    hash[:a] = 1
    Hash[hash].default.should == nil
