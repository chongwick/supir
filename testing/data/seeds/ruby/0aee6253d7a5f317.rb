    -> {
      Time.new(2022, 10, 5, 13, 30).deconstruct_keys
    }.should.raise(ArgumentError)
