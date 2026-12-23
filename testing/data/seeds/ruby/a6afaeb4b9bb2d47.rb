      str = "abc".dup.force_encoding Encoding::IBM437
      result = str.ljust 5, "あ"
      result.should == "abcああ"
      result.encoding.should.equal?(Encoding::UTF_8)
