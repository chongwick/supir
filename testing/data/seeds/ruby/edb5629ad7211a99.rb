    -> {
      [1, 2, 3].pack("w\x00w")
    }.should.raise(ArgumentError, /unknown pack directive/)
