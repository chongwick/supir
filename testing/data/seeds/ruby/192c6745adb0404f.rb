    -> do
      Module.new.send(:protected, :undefined)
    end.should.raise(NameError)
