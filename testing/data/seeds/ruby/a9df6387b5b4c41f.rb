      -> {
        -> x { x }.call(1, 2)
      }.should.raise(ArgumentError)

      -> {
        -> x { x }.call(1, 2, 3)
      }.should.raise(ArgumentError)
