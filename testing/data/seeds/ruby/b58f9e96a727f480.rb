      str = "abc".dup.force_encoding Encoding::IBM437
      result = str.center 6, "あ"
      result.should == "あabcああ"
      result.encoding.should.equal?(Encoding::UTF_8)
