    -> do
      eval('using', TOPLEVEL_BINDING)
    end.should.raise(ArgumentError)

    -> do
      eval('using "foo"', TOPLEVEL_BINDING)
    end.should.raise(TypeError)
