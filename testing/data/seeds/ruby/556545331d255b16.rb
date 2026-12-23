      str = "abc".dup.force_encoding Encoding::IBM437
      result = str.rjust 5, "あ"
      result.should == "ああabc"
      result.encoding.should.equal?(Encoding::UTF_8)
