    -> do
      Class.new do
        def foo() "foo" end
        private_class_method :foo
      end
    end.should.raise(NameError)
