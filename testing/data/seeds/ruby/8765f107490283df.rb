      (1..10).clamp(3, 3).should == (3..3)
      (1..10).clamp(3..3).should == (3..3)
