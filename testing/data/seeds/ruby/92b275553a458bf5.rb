      str = +"\x00\x00"
      str.bit_set(4..11)
      str.should == "\xF0\x0F"
