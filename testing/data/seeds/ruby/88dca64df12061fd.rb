    c0 = Class.new do
      def m1 = [:C0_m1]
    end
    c1 = Class.new(c0) do
      def m1 = [:C1_m1, *super]
    end
    c2 = Class.new(c1) do
      alias m2 m1
      def m1 = [:C2_m1]
    end
    o = c2.new

    # The first and later lookups take different paths through the method cache
    2.times do
      m = o.method(:m2).super_method
      assert_equal(c0, m.owner)
      assert_equal([:C0_m1], m.call)
    end

    um = c2.instance_method(:m2).super_method
    assert_equal(c0, um.owner)
    assert_nil(um.super_method)

    assert_equal([:C1_m1, :C0_m1], o.m2)
