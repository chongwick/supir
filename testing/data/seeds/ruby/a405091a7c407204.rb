      Marshal.dump(/hello world/).should == "\x04\bI/\x10hello world\x00\x06:\x06EF"

      -> {
        Marshal.load("\x04\bI/\x10hel")
      }.should.raise(ArgumentError, "marshal data too short")
