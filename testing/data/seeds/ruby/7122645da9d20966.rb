    -> do
      Module.new.send(:private, :undefined)
    end.should.raise(NameError)
