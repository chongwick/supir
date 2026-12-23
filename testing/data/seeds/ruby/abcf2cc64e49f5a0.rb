      c = Class.new do
        def self.foo() "foo" end
        private_class_method [:foo]
      end
      -> { c.foo }.should.raise(NoMethodError)
