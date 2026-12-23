      str = "\xAA"
      str.bit_set?(0, lsb_first: false).should == true
      str.bit_set?(1, lsb_first: false).should == false
      str.bit_set?(7, lsb_first: false).should == false
