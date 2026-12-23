      a, b = raise rescue [1, 2]

      a.should == 1
      b.should == 2
