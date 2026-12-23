    a = Module.new
    b = Module.new { include a }
    c = Class.new { include b }
    d = Class.new(c)

    order = [a, b, c, d]
    assert_equal([b, c, d], a.descendants.sort_by {|m| order.index(m)})
    assert_equal([c, d], b.descendants.sort_by {|m| order.index(m)})
    assert_equal([d], c.descendants)
    assert_equal([], d.descendants)

    # prepend
    pre = Module.new
    e = Class.new { prepend pre }
    assert_include(pre.descendants, e)

    # diamond inclusion does not produce duplicates
    f = Class.new { include a; include b }
    descendants = a.descendants
    assert_equal(descendants.uniq, descendants)
    assert_include(descendants, f)

    # include into a module propagates to existing includers
    g = Module.new
    h = Module.new
    i = Class.new { include h }
    h.include(g)
    assert_include(g.descendants, h)
    assert_include(g.descendants, i)

    # singleton classes are excluded, even via Object#extend
    obj = Object.new
    obj.extend(a)
    assert_not_include(a.descendants, obj.singleton_class)

    # duality with Module#ancestors, except that the receiver is excluded
    all = [a, b, c, d, pre, e, f, g, h, i]
    all.each do |x|
      dx = x.descendants
      assert_not_include(dx, x)
      all.each do |y|
        next if x == y
        assert_equal(y.ancestors.include?(x), dx.include?(y),
                     "#{x.inspect} vs #{y.inspect}")
      end
    end
