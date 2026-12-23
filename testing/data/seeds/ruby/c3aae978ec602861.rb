    t = Thread.new {}
    t.join
    t.join(0).should.equal?(t)
    t.join(0.0).should.equal?(t)
    t.join(nil).should.equal?(t)
