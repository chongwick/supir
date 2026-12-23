    -> {
      Hash[[:a]]
    }.should.raise(ArgumentError, "wrong element type Symbol at 0 (expected array)")
    -> {
      Hash[[nil]]
    }.should.raise(ArgumentError, "wrong element type nil at 0 (expected array)")
