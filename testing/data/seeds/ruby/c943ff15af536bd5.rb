      s = "\u2192".dup.force_encoding("binary").to_sym
      sym = Marshal.load("\x04\b:\b\xE2\x86\x92")
      sym.should == s
      sym.encoding.should == Encoding::BINARY
