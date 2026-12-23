      a = []
      a << a
      Marshal.dump(a).should == "\x04\b[\x06@\x00"
