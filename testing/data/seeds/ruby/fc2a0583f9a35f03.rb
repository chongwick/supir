      h = {}
      h.compare_by_identity

      Marshal.dump([h, :Hash]).should == "\x04\b[\aC:\tHash{\x00;\x00"
