    -> {
      Enumerator.product(1..3, foo: 1, bar: 2)
    }.should.raise(ArgumentError, "unknown keywords: :foo, :bar")
