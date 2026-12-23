      object = Object.new
      class << object
        undef_method :singleton_method_added

        -> {
          def foo
          end
        }.should.raise(NoMethodError, /undefined method [`']singleton_method_added' for #<Object:/)

        -> {
          define_method(:bar) {}
        }.should.raise(NoMethodError, /undefined method [`']singleton_method_added' for #<Object:/)
      end

      -> {
        object.define_singleton_method(:baz) {}
      }.should.raise(NoMethodError, /undefined method [`']singleton_method_added' for #<Object:/)
