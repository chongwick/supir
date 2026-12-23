    x = Object.new
    xs = x.singleton_class
    x.freeze
    assert_predicate(xs, :frozen?)

    y = Object.new
    ys = y.singleton_class
    ys.prepend(Module.new)
    y.freeze
    assert_predicate(ys, :frozen?, '[Bug #19169]')
