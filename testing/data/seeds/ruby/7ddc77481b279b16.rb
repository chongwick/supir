      str = "\xAA"
      str.bit_get(0).should == 0
      str.bit_get(1).should == 1
      str.bit_get(7).should == 1
