      set = Set["one", "two"].compare_by_identity
      classified = set.classify { |x| x.length }
      classified.values.each { |s| s.compare_by_identity?.should == false }
