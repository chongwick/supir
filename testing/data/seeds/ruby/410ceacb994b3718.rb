      c = Class.new(Time)
      t = c.at(0)
      t.should.instance_of?(c)
