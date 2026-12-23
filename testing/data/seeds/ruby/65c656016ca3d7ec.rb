    -> do
      FalseClass.allocate
    end.should.raise(TypeError)
