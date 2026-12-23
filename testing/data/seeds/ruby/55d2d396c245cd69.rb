    m = Module.new
    c = Class.new do
      def x; :x end
    end
    c.prepend(m)
    Module.new do
      refine c do
        def x; :y end
      end
    end
    Module.new do
      refine c do
        def x; :z end
      end
    end

    o1 = c.new
    o2 = c.new
    assert_equal(:x, o1.public_send(:x))
    assert_equal(:x, o2.public_send(:x))
    o1.singleton_class.send(:private, :x)
    o2.singleton_class.send(:public, :x)

    assert_raise(NoMethodError) { o1.public_send(:x) }
    assert_equal(:x, o2.public_send(:x))
