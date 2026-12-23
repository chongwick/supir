      s = "\u2192"

      sym = Marshal.load("\x04\bI:\b\xE2\x86\x92\x06:\x06ET")
      sym.should == s.encode("utf-8").to_sym
      sym.encoding.should == Encoding::UTF_8

      sym = Marshal.load("\x04\bI:\t\xFE\xFF!\x92\x06:\rencoding\"\vUTF-16")
      sym.should == s.encode("utf-16").to_sym
      sym.encoding.should == Encoding::UTF_16

      sym = Marshal.load("\x04\bI:\a\x92!\x06:\rencoding\"\rUTF-16LE")
      sym.should == s.encode("utf-16le").to_sym
      sym.encoding.should == Encoding::UTF_16LE

      sym = Marshal.load("\x04\bI:\a!\x92\x06:\rencoding\"\rUTF-16BE")
      sym.should == s.encode("utf-16be").to_sym
      sym.encoding.should == Encoding::UTF_16BE

      sym = Marshal.load("\x04\bI:\a\xA2\xAA\x06:\rencoding\"\vEUC-JP")
      sym.should == s.encode("euc-jp").to_sym
      sym.encoding.should == Encoding::EUC_JP

      sym = Marshal.load("\x04\bI:\a\x81\xA8\x06:\rencoding\"\x10Windows-31J")
      sym.should == s.encode("sjis").to_sym
      sym.encoding.should == Encoding::SJIS
