      str = "\x00\x80"
      str.bit_get(8, lsb_first: false).should == 1
