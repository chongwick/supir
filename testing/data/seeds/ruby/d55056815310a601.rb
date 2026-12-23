    c = Class.new(Module) {private def foo; end}
    k = c.new
    k.singleton_class
    c.module_eval {prepend(Module.new)}
    assert_equal([:foo], k.private_methods(false))
