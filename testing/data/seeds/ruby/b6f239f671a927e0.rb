      str = "\xF0"
      result = str.bitwise_xor("\xCC")
      result.should == "\x3C".b
      result.should_not.equal?(str)
      str.should == "\xF0"
