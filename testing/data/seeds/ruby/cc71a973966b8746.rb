      -> {
        -> x { x }.call
      }.should.raise(ArgumentError)

      -> {
        -> x, y { [x,y] }.call(1)
      }.should.raise(ArgumentError)
