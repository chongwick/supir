    -> do
      Class.new do
        private_class_method :foo
      end
    end.should.raise(NameError)
