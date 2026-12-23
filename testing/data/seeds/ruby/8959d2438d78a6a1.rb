      str = "\xAA"
      str.bit_get(0, lsb_first: false).should == 1
      str.bit_get(1, lsb_first: false).should == 0
      str.bit_get(7, lsb_first: false).should == 0
