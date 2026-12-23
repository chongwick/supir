    t = Thread.new {}
    t.join
    t.join(0).should.equal?(t)
