    set1 = Set[:a].compare_by_identity
    set2 = Set[1, 2]
    set1.replace(set2)
    set1.compare_by_identity?.should == false

    set3 = Set[:a]
    set4 = Set[1, 2].compare_by_identity
    set3.replace(set4)
    set3.compare_by_identity?.should == true
