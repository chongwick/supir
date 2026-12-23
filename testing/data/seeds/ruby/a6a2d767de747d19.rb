    t = Thread.new {}
    t.join.should.equal?(t)
