    -> do
      TrueClass.allocate
    end.should.raise(TypeError)
