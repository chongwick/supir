    c = Class.new(Time)
    t = c.now

    t.should.instance_of?(c)
    t.dup.should.instance_of?(c)
