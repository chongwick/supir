      str = +"\x00\x00"
      str.bit_flip(8, lsb_first: false)
      str.should == "\x00\x80"
