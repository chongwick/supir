      str = +"\xFF"
      str.bit_clear(1, lsb_first: false)
      str.should == "\xBF"
