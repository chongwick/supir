    FalseClass.module_eval do
      def foo
        'foo'
      end
    end
    -> {42.foo}.should.raise(NoMethodError)
