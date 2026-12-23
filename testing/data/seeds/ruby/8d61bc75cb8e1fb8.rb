      m = Module.new do
        def test; end

        module_function
        alias_method :test_alias, :test
      end

      m.should_not.respond_to?(:test)
      m.should_not.respond_to?(:test_alias)
