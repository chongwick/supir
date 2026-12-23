      klass = Class.new do
        def test_method
        end
        define_method(:initialize, instance_method(:test_method))
      end
      klass.private_instance_methods(false).should.include?(:initialize)
