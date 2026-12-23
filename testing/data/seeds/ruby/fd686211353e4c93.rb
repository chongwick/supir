    -> do
      Class.new do
        public_class_method :foo
      end
    end.should.raise(NameError)
