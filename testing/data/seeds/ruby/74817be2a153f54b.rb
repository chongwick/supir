    -> do
      Random.new.rand(-1.234567)
    end.should.raise(ArgumentError)
