    klass = Class.new
    _refinement = Module.new { refine(klass) { def foo; end } }
    klass.new.foo rescue nil # cache the refinement method entry
    klass.define_method(:foo) { 42 }
    assert_equal(42, klass.new.foo)
