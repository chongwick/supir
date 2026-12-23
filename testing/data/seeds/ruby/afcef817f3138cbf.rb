    set = Set[1, 2, Set[3, 4, Set[5, 6, Set[7, 8]]], 9, 10]
    set.flatten!
    set.should == Set[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
