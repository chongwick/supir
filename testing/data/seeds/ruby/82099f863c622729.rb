      (1.0..16.0).size.should == 16
      (1.0...16.0).size.should == 15
      (1.0..15.9).size.should == 15
      (1.1..16.0).size.should == 15
      (1.1..15.9).size.should == 15
