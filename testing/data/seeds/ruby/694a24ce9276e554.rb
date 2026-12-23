    h = {}
    -> do
      h.default_proc = -> a { }
    end.should.raise(TypeError)
    -> do
      h.default_proc = -> a, b, c { }
    end.should.raise(TypeError)
