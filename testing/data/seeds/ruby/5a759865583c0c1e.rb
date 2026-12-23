      str = "abc".dup.force_encoding("us-ascii")
      data = "\x04\bI\"\babc\x06:\x06EF"
      result = Marshal.load(data)
      result.should == str
      result.encoding.should.equal?(Encoding::US_ASCII)
