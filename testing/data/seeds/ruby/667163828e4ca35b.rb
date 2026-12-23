      set = Set[1, 2, Set[3, 4]].compare_by_identity
      set.flatten!
      set.compare_by_identity?.should == false
