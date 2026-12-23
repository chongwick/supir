      str = "\x00\x80"
      str.bit_set?(8, lsb_first: false).should == true
