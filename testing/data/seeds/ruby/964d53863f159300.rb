    -> do
      NilClass.allocate
    end.should.raise(TypeError)
