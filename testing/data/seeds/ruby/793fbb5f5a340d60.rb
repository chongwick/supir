      a = (0..100).to_a
      -> do
        a.product(a, a, a, a, a, a, a, a, a, a)
      end.should.raise(RangeError)
