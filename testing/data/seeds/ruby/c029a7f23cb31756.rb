    t = Thread.new { }
    t.join
    -> { t.join(:foo) }.should.raise TypeError
    -> { t.join("bar") }.should.raise TypeError
