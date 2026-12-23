      klass = Class.allocate
      -> do
        klass.new
      end.should.raise(Exception)
