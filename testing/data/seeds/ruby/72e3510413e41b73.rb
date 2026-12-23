    m = Module.new do
      protected
      def test() end
      module_function :test
    end

    m.public_methods(false).should.include?(:test)
    m.private_instance_methods(false).should.include?(:test)
