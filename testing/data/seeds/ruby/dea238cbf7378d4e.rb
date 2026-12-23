    m = Module.new do
      def test() "hello" end
      module_function :test
    end

    m.public_methods(false).should.include?(:test)
