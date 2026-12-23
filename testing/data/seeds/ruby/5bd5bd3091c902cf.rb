      [0, 1, 2].intersect?([3, 4]).should == false
      [3, 4].intersect?([0, 1, 2]).should == false
      [3, 4].intersect?([]).should == false
      [].intersect?([0, 1, 2]).should == false
