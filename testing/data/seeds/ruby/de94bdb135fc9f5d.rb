    -> do
      [1].to_enum.each_with_index(:glark)
    end.should.raise(ArgumentError)
