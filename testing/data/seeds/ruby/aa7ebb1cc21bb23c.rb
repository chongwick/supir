    [Module, Class].each do |klass|
      mod = klass.new do
        prepend(Module.new)
        def foo; end
      end
      mod.freeze
      assert_raise(FrozenError, '[Bug #19166]') { mod.send(:remove_method, :foo) }
      assert_equal([:foo], mod.instance_methods(false))
    end
