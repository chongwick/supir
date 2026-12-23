    -> do
      Random.new.rand(Object.new..67)
    end.should.raise(ArgumentError)
