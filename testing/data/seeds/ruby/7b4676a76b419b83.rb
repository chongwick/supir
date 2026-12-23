      c = Class.new(Time)
      t = c.at(Time.now)
      t.should.instance_of?(c)
