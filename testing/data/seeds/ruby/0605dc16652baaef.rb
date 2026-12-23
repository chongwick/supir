    h = {}
    -> do
      h.default_proc = -> a, b { }
    end.should_not.raise(TypeError)
