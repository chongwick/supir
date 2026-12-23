    klass = Class.new
    klass.prepend(Module.new)

    klass.new.freeze
    klass.define_method(:bar) {}
    assert_equal klass, klass.remove_method(:bar), '[Bug #19164]'
