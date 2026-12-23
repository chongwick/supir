      a = [1]
      a << a
      b = Marshal.load(Marshal.dump(a), nil)
      b.should == a
