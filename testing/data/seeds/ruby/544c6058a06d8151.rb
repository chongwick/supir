      t = Time.now.utc
      t2 = Marshal.load(Marshal.dump(t))
      t2.should.utc?
