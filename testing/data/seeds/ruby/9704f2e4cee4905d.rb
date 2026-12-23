    t = Thread.new { Thread.current }
    t.value.should.equal?(t)
    Thread.current.should_not.equal?(t.value)
