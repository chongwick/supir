    -> do
      Module.new.public_instance_method(:missing)
    end.should.raise(NameError)
