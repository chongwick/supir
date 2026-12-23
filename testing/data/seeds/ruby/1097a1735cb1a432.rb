    -> do
      1.instance_eval { def foo; end }
    end.should.raise(TypeError)
    -> do
      :foo.instance_eval { def foo; end }
    end.should.raise(TypeError)
