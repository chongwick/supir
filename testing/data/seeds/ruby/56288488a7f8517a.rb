      -> do
        Class.allocate.superclass
      end.should.raise(TypeError)
