    set = Set[1, 2].compare_by_identity
    set.flatten!
    set.compare_by_identity?.should == true
