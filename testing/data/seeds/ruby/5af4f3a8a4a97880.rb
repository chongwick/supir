      str = +"\xF0"
      str.bitwise_and!("\xCC").should.equal?(str)
      str.should == "\xC0"
