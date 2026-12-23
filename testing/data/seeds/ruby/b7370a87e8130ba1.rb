      str = +"\xF0"
      str.bitwise_xor!("\xCC").should.equal?(str)
      str.should == "\x3C"
