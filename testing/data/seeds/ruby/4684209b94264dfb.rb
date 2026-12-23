    m = /l/.match("l")

    -> {
      m.deconstruct_keys
    }.should.raise(ArgumentError, "wrong number of arguments (given 0, expected 1)")
