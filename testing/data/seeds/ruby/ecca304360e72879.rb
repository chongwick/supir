      str = +"\x00"
      str.bit_set(1, lsb_first: false)
      str.should == "\x40"
