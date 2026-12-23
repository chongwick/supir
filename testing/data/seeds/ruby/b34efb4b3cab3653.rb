      (1..10).clamp(3, 7).should == (3..7)
      (..10).clamp(3, 7).should == (3..7)
