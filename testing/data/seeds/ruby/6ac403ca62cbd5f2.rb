    -> do
      Class.new do
        def foo() "foo" end
        public_class_method :foo
      end
    end.should.raise(NameError)
