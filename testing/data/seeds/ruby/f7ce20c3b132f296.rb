    c = Class.new do
      def x; :x end
    end
    sc = Class.new(c)
    Module.new do
      refine sc do
        def x; :y end
      end
    end
    Module.new do
      refine sc do
        def x; :z end
      end
    end
    o1 = sc.new
    o2 = sc.new
    o1.singleton_class.send(:private, :x)
    o2.singleton_class.send(:public, :x)
    assert_raise(NoMethodError) { o1.public_send(:x) }
    assert_equal(:x, o2.public_send(:x))
