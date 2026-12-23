      str = "\x6d\xc3\xb6\x68\x72\x65".dup.force_encoding("utf-8")
      data = "\x04\bI\"\vm\xC3\xB6hre\x06:\x06ET"
      result = Marshal.load(data)
      result.should == str
      result.encoding.should.equal?(Encoding::UTF_8)
