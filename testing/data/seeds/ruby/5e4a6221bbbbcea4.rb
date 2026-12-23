      Marshal.dump("hello").should == "\x04\b\"\nhello"

      -> {
        Marshal.load("\x04\b\"\nhel")
      }.should.raise(ArgumentError, "marshal data too short")
