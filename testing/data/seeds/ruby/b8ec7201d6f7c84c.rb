    c0 = Class.new do
      def m1
        [:C0_m1]
      end
      def m2
        [:C0_m2]
      end
    end

    c1 = Class.new(c0) do
      def m1
        [:C1_m1] + super
      end
      alias m2 m1
    end

    c2 = Class.new(c1) do
      def m2
        [:C2_m2] + super
      end
    end
    o1 = c2.new
    assert_equal([:C2_m2, :C1_m1, :C0_m1], o1.m2)

    m = o1.method(:m2)
    assert_equal([:C2_m2, :C1_m1, :C0_m1], m.call)

    m = m.super_method
    assert_equal([:C1_m1, :C0_m1], m.call)

    m = m.super_method
    assert_equal([:C0_m1], m.call)

    assert_nil(m.super_method)
