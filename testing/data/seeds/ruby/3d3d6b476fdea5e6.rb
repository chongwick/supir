      str = +"\xFF\xFF"
      str.bit_clear(4, 8).should.equal?(str)
      str.should == "\x0F\xF0"
