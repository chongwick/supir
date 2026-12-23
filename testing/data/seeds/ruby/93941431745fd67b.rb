      set1 = Set[1, 2]
      set2 = Set[3, 4, Set[5, 6]]

      set1.send(:flatten_merge, set2).should == Set[1, 2, 3, 4, 5, 6]
