    a = [1, 2, 3]
    -> {
      a.map(:foo)
    }.should.raise(ArgumentError)
