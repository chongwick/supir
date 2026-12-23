      str = +"\x00\xFF"
      str.bit_flip(4, 8).should.equal?(str)
      str.should == "\xF0\xF0"
