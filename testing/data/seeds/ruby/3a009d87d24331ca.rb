      str = +"\xFF"
      str.bit_clear(1).should.equal?(str)
      str.should == "\xFD"
