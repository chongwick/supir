      str = +"\x00\x00"
      str.bit_set(4, 8).should.equal?(str)
      str.should == "\xF0\x0F"
