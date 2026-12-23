    c = Class.new
    sc = Class.new(c)
    ssc = Class.new(sc)
    [c, sc, ssc].each do |k|
      k.include Module.new
      k.new.define_singleton_method(:force_singleton_class){}
    end
    assert_equal([sc], c.subclasses)
    assert_equal([ssc], sc.subclasses)
    assert_equal([], ssc.subclasses)

    object_subclasses = Object.subclasses
    assert_include(object_subclasses, c)
    assert_not_include(object_subclasses, sc)
    assert_not_include(object_subclasses, ssc)
    object_subclasses.each do |subclass|
      assert_equal Object, subclass.superclass, "Expected #{subclass}.superclass to be Object"
    end
