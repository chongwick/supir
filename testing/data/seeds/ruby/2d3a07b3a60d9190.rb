    ->{
      Hash[[[:a, :b, :c]]]
    }.should.raise(ArgumentError, "invalid number of elements (3 for 1..2)")
