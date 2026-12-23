      regexp = Marshal.load(Marshal.dump(/foo/), freeze: true)
      regexp.should == /foo/
      regexp.should.frozen?
