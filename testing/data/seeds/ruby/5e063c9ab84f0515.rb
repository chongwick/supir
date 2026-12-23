      Marshal.dump(String).should == "\x04\bc\vString"

      -> {
        Marshal.load("\x04\bc\vStr")
      }.should.raise(ArgumentError, "marshal data too short")
