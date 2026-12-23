      str = +"\x00"
      str.bit_flip(1).should.equal?(str)
      str.should == "\x02"
      str.bit_flip(1)
      str.should == "\x00"
