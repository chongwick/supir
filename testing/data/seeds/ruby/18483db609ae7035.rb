      Marshal.dump(Object.new).should == "\x04\bo:\vObject\x00"

      -> {
        Marshal.load("\x04\bo:\vObj")
      }.should.raise(ArgumentError, "marshal data too short")
