      t = Time.now
      t2 = Marshal.load(Marshal.dump(t))
      t2.instance_variables.should.empty?
