    set1 = Set[:a].compare_by_identity
    set1.replace([1, 2])
    set1.compare_by_identity?.should == true
