      c = Class.new do
        class << self
          private
          def foo() "foo" end
        end
        public_class_method [:foo]
      end

      c.foo.should == "foo"
