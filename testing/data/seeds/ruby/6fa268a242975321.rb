    time_start = Time.now
    time_end = Time.now + 1.0
    (time_start...time_end).min.should.equal?(time_start)
