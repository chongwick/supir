    -> do
      [11,"22"].max
    end.should.raise(ArgumentError)
    -> do
      [11,12,22,33].max{|a, b| nil}
    end.should.raise(ArgumentError)
