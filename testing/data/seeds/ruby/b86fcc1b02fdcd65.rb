    -> do
      (1.0).instance_exec { def foo; end }
    end.should.raise(TypeError)
    -> do
      (1 << 64).instance_exec { def foo; end }
    end.should.raise(TypeError)
