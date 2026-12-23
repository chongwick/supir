      str = "abc".dup.force_encoding Encoding::IBM437
      result = str.center 6
      result.should == " abc  "
      result.encoding.should.equal?(Encoding::IBM437)
