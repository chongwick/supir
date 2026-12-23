    -> do
      Module.new do
        refine String
      end
    end.should.raise(ArgumentError)
