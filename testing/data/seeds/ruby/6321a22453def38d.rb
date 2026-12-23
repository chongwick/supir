      str = +"\xFF\xFF"
      str.bit_clear(4..11)
      str.should == "\x0F\xF0"
