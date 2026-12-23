      str = +"\x00"
      str.bit_flip(1, lsb_first: false)
      str.should == "\x40"
