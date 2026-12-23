    -> do
      1.instance_eval do
        alias :foo :to_s
      end
    end.should.raise(TypeError)

    -> do
      :blah.instance_eval do
        alias :foo :to_s
      end
    end.should.raise(TypeError)
