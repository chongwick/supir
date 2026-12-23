    c = Class.new(Time)
    x = c.now + 1
    x.should.instance_of?(Time)
