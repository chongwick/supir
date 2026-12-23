      t = Time.new(2007,11,1,15,25,0, "+09:00")
      t2 = Marshal.load(Marshal.dump(t))
      t2.utc_offset.should == 32400
