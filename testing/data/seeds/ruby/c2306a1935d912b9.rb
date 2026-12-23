    m = Module.new do
      const_set(:C, :m)
    end
    c = Class.new do
      const_set(:C, :c)
      prepend m
    end
    sc = Class.new(c)
    # Situation from [Bug #17887]
    assert_equal(sc.ancestors.take(3), [sc, m, c])
    assert_equal(:m, sc.const_get(:C))
    assert_equal(:m, sc::C)

    assert_equal(:c, c::C)

    m.send(:remove_const, :C)
    assert_equal(:c, sc.const_get(:C))
    assert_equal(:c, sc::C)

    # Same ancestors, built with include instead of prepend
    m = Module.new do
      const_set(:C, :m)
    end
    c = Class.new do
      const_set(:C, :c)
    end
    sc = Class.new(c) do
      include m
    end

    assert_equal(sc.ancestors.take(3), [sc, m, c])
    assert_equal(:m, sc.const_get(:C))
    assert_equal(:m, sc::C)

    m.send(:remove_const, :C)
    assert_equal(:c, sc.const_get(:C))
    assert_equal(:c, sc::C)

    # Situation from [Bug #17887], but with modules
    m = Module.new do
      const_set(:C, :m)
    end
    m2 = Module.new do
      const_set(:C, :m2)
      prepend m
    end
    c = Class.new do
      include m2
    end
    assert_equal(c.ancestors.take(3), [c, m, m2])
    assert_equal(:m, c.const_get(:C))
    assert_equal(:m, c::C)
