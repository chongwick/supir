    hash = Hash.new(1)
    hash.compact.default.should == 1
    hash[:a] = 1
    hash.compact.default.should == 1
