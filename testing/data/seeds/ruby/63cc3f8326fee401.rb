    -> do
      [11,"22"].min
    end.should.raise(ArgumentError)
    -> do
      [11,12,22,33].min{|a, b| nil}
    end.should.raise(ArgumentError)
