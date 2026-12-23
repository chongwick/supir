      5.div(2).should == (5 / 2).floor
      5.div(2.0).should == (5 / 2.0).floor
      5.div(-2).should == (5 / -2).floor

      5.div(100).should == (5 / 100).floor
      5.div(100.0).should == (5 / 100.0).floor
      5.div(-100).should == (5 / -100).floor
