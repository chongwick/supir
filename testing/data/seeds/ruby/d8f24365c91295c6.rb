      str = +"\x00\xFF"
      str.bit_flip(4..11)
      str.should == "\xF0\xF0"
