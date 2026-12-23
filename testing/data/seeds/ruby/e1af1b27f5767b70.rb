      klass = Class.new do
        define_method(:initialize) { }
      end
      klass.private_instance_methods(false).should.include?(:initialize)
