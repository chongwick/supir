    FalseClass.module_exec do
      def foo
        'foo'
      end
    end
    -> {42.foo}.should.raise(NoMethodError)
