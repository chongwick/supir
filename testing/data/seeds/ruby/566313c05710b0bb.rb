      str = +"\x00"
      str.bit_set(1).should.equal?(str)
      str.should == "\x02"
