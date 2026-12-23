      (0.0).round(-1).should == 0
      (-0.0).round(-1).should == 0
      (0.0).round(-1, half: :up).should == 0
