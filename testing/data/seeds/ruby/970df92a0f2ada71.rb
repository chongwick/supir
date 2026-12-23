    -> do
      1.instance_exec { def foo; end }
    end.should.raise(TypeError)
    -> do
      :foo.instance_exec { def foo; end }
    end.should.raise(TypeError)
