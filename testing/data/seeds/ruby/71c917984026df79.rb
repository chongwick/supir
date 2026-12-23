    Set[Set[1], Set[2], Set[3]].should == Set[Set[3], Set[2], Set[1]]

    set1 = Set[Set["a", "b"], Set["c", "d"], Set["e", "f"]]
    set2 = Set[Set["c", "d"], Set["a", "b"], Set["e", "f"]]
    set1.should == set2
