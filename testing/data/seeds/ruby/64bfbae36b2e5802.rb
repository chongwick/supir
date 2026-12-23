    mod = Module.new do
      def foo = [:mod, super]
      def bar = [:mod, super]
    end
    klass = Class.new do
      def foo = :klass
      def bar = :klass
    end

    o = klass.new
    o.singleton_class.prepend(mod)
    def o.foo; [:singleton, self]; end
    clone = o.clone

    # The clone has its own copy of the prepended chain
    # and does not run methods of the original's singleton class.
    clone_singleton = clone.singleton_class
    assert_equal([mod, clone_singleton, klass], clone_singleton.ancestors.first(3))
    assert_equal([:mod, [:singleton, clone]], clone.foo)
    assert_equal([:mod, [:singleton, o]], o.foo)
    assert_equal([:mod, :klass], clone.bar)

    def o.bar; :original_only; end
    assert_equal([:mod, :original_only], o.bar)
    assert_equal([:mod, :klass], clone.bar)

    # Same for singleton classes of classes
    klass.singleton_class.prepend(mod)
    def klass.foo; [:singleton, self]; end
    klass_clone = klass.clone
    assert_equal([:mod, [:singleton, klass_clone]], klass_clone.foo)
    def klass.foo; :original_only; end
    assert_equal([:mod, [:singleton, klass_clone]], klass_clone.foo)
