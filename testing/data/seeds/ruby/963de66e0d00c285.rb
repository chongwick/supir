      ary = [4, 2, 1, 5, 1, 3]
      seen = []
      ary.find { |x| seen << x; ary.clear; false }
      seen.should == [4]
