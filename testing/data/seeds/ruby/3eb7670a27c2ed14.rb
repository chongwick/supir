    hash = {}.compare_by_identity
    hash.compact.compare_by_identity?.should == true
    hash[:a] = 1
    hash.compact.compare_by_identity?.should == true
