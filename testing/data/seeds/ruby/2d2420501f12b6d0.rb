      set1 = Set[1, 2, 3]
      set2 = Set[5, 6, 7]
      set2 << set2

      -> { set1.send(:flatten_merge, set2) }.should.raise(ArgumentError)
