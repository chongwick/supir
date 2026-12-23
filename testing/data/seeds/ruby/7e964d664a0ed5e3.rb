      str = +"\xF0"
      str.bitwise_or!("\x0C").should.equal?(str)
      str.should == "\xFC"
