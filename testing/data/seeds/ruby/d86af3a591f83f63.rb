    -> do
      Module.new.send(:public, :undefined)
    end.should.raise(NameError)
