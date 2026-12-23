    set = Set[1, 2].compare_by_identity
    set.merge([3, 4])
    set.compare_by_identity?.should == true

    set2 = Set[1, 2].compare_by_identity
    set2.merge(Set[3, 4])
    set2.compare_by_identity?.should == true
