      Marshal.dump(1.3).should == "\x04\bf\b1.3"

      -> {
        Marshal.load("\004\bf\v1")
      }.should.raise(ArgumentError, "marshal data too short")
