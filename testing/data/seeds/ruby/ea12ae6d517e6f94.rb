    klass = Class.new do
      def foo
        "foo"
      end
    end
    f = klass.new
    f.foo
    klass.class_eval do
      private :foo
    end
    -> { f.foo }.should.raise(NoMethodError)
