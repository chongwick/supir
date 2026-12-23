      (1...10).clamp(3, 7).should == (1...10).clamp(3..7)
      (1...10).clamp(3, 10).should == (1...10).clamp(3..10)
