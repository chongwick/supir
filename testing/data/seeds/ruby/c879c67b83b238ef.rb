    ancestors = sc_ancestors = nil
    b = Class.new
    b.define_singleton_method(:initialize_dup) do |x|
      ancestors = self.ancestors
      sc_ancestors = singleton_class.ancestors
      super(x)
    end

    a = Class.new(b)

    c = a.dup

    expected_ancestors = [c, b, *Object.ancestors]
    expected_sc_ancestors = [c.singleton_class, b.singleton_class, *Object.singleton_class.ancestors]
    assert_equal expected_ancestors, ancestors
    assert_equal expected_sc_ancestors, sc_ancestors
    assert_equal expected_ancestors, c.ancestors
    assert_equal expected_sc_ancestors, c.singleton_class.ancestors
