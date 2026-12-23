    -> {
      Hash[[[:a, 1], [:b], 42, [:d, 2], [:e, 2, 3], []]]
    }.should.raise(ArgumentError, "wrong element type Integer at 2 (expected array)")
