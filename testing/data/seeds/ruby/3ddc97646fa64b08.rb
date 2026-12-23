    ancestors = sc_ancestors = nil
    a = Class.new
    a.define_singleton_method(:initialize_clone) do |x|
      ancestors = self.ancestors
      sc_ancestors = singleton_class.ancestors
      super(x)
    end

    c = a.clone

    expected_ancestors = [c,  *Object.ancestors]
    expected_sc_ancestors = [c.singleton_class, *Object.singleton_class.ancestors]
    assert_equal expected_ancestors, ancestors
    assert_equal expected_sc_ancestors, sc_ancestors
    assert_equal expected_ancestors, c.ancestors
    assert_equal expected_sc_ancestors, c.singleton_class.ancestors
