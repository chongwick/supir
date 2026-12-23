      str = "あ"
      encoded = str.encode(Encoding::UTF_8)
      encoded.should_not.equal?(str)
      encoded.should == str
