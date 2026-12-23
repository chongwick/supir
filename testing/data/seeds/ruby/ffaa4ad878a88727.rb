    m = Module.new
    sc = Class.new
    a = Class.new(sc) do
      def b; 2 end
      prepend m
    end

    a2 = a.dup.new

    assert_kind_of Object, a2
    assert_kind_of sc, a2
    refute_kind_of a, a2
    assert_kind_of m, a2

    assert_kind_of Class, a2.class
    assert_kind_of sc.singleton_class, a2.class
    assert_same sc, a2.class.superclass
