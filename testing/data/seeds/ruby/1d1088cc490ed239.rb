    -> do
      Random.new.rand(0)
    end.should.raise(ArgumentError)
