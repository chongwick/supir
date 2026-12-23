      set1 = Set[]
      set2 = Set[set1]
      set1 << set2
      set1.to_s.should.is_a?(String)
      set1.to_s.should.include?("#<Set: {...}>")
