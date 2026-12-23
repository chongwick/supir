        klass = Class.new
        Class.new do
          klass.send(:define_method, :bar) {}
          private
          klass.send(:define_method, :baz) {}
        end

        klass.public_instance_methods(false).should.include?(:bar)
        klass.public_instance_methods(false).should.include?(:baz)
