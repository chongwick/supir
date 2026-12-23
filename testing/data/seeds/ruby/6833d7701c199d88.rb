        klass = Class.new do
          define_method(:bar) {}
          private
          define_method(:baz) {}
        end

        klass.public_instance_methods(false).should.include?(:bar)
        klass.private_instance_methods(false).should.include?(:baz)
