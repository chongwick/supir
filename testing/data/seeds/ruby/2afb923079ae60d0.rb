      set = Set["one", "two"].compare_by_identity
      res = set.divide { |x| x.length }
      res.each { |s| s.compare_by_identity?.should == false }
