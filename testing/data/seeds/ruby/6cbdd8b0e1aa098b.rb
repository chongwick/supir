    -> {
      -> *a, b do
        [a, b]
      end.call
    }.should.raise(ArgumentError)
