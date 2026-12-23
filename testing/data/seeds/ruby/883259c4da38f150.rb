      str = "\x00\xAA"
      result = str.bitwise_not
      result.should == "\xFF\x55".b
      result.should_not.equal?(str)
      str.should == "\x00\xAA"
