    o = Object.new

    -> {
      [o, 1].sort
    }.should.raise(ArgumentError)
