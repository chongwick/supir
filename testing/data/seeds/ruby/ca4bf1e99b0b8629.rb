      t = Time.new

      t1, t2 = Marshal.load(Marshal.dump([t, t]))
      t1.should.equal? t2
