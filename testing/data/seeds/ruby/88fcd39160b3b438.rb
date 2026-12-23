      t = Time.now
      Marshal.load(Marshal.dump(t)).nsec.should == t.nsec
