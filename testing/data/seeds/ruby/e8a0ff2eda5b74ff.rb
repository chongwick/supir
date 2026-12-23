    -> do
      Random.new.rand(-12)
    end.should.raise(ArgumentError)
