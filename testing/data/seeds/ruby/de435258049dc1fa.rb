    t = Thread.new { Thread.current.kill }
    t.join.should.equal?(t)
