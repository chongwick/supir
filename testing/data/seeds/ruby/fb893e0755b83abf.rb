      [0, 1, 3, 4].bsearch { |x| Float::INFINITY }.should == nil
      [0, 1, 3, 4].bsearch { |x| -Float::INFINITY }.should == nil
