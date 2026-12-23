    c = Class.new(Thread)
    t = c.start { }
    t.should.is_a?(c)

    t.join
