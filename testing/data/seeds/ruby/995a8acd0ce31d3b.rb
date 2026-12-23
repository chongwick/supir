      Encoding.default_internal = nil
      str = "abc"
      encoded = str.encode
      encoded.should_not.equal?(str)
      encoded.should == str
