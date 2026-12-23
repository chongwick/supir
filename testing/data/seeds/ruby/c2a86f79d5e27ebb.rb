      Encoding.default_internal = nil
      str = "あ"
      encoded = str.encode
      encoded.should_not.equal?(str)
      encoded.should == str
