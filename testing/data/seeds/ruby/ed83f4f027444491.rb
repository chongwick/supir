      str = "\xC3\xB8".dup.force_encoding("BINARY")
      data = "\x04\b\"\a\xC3\xB8".dup.force_encoding("UTF-8")
      result = Marshal.load(data)
      result.encoding.should == Encoding::BINARY
      result.should == str
