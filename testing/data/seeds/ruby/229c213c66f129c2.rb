      str = "\xF0"
      result = str.bitwise_or("\x0C")
      result.should == "\xFC".b
      result.should_not.equal?(str)
      str.should == "\xF0"
