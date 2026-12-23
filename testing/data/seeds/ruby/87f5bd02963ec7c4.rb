    time_start = Time.now
    time_end = Time.now + 1.0
    -> { (time_start...time_end).max  }.should.raise(TypeError)
