      str = +"\xFF\xFF"
      str.bit_clear(8, lsb_first: false)
      str.should == "\xFF\x7F"
