    -> {
      Time.new(2000, 1, 1, 0, 0, 0, "+01:60")
    }.should.raise(ArgumentError)
    -> {
      Time.new(2000, 1, 1, 0, 0, 0, "+01:99")
    }.should.raise(ArgumentError)
