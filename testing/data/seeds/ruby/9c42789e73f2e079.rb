    -> do
      Module.new do
        refine {}
      end
    end.should.raise(ArgumentError)
