    klass = Class.new { def foo; end }
    _refinement = Module.new do
      refine(klass) { def foo; :refined; end }
    end
    klass.prepend(Module.new)
    klass.new.foo # cache foo
    klass.define_method(:foo) { :second }
    assert_equal(:second, klass.new.foo)
