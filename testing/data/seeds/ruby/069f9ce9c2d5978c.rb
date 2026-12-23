    -> do
      Random.new.rand(68..Object.new)
    end.should.raise(ArgumentError)
