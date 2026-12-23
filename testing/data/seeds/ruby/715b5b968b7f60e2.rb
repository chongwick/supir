      Marshal.dump(Kernel).should == "\x04\bm\vKernel"

      -> {
        Marshal.load("\x04\bm\vKer")
      }.should.raise(ArgumentError, "marshal data too short")
