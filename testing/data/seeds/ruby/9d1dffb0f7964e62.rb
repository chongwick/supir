      str = "\xAA"
      str.bit_set?(0).should == false
      str.bit_set?(1).should == true
      str.bit_set?(7).should == true
