      str = "\xF0"
      result = str.bitwise_and("\xCC")
      result.should == "\xC0".b
      result.should_not.equal?(str)
      str.should == "\xF0"
