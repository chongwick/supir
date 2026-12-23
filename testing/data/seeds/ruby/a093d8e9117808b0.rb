      string = Marshal.load(Marshal.dump("foo"), :freeze.to_proc)
      string.should.frozen?
