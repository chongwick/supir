    c = Time.dup
    t = c.now

    t.should.instance_of?(c)
    t.should_not.instance_of?(Time)

    t.dup.should.instance_of?(c)
    t.dup.should_not.instance_of?(Time)
