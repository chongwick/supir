    c = Complex(1,1)
    assert_not_respond_to(c, :%)
    assert_not_respond_to(c, :div)
    assert_not_respond_to(c, :divmod)
    assert_not_respond_to(c, :floor)
    assert_not_respond_to(c, :ceil)
    assert_not_respond_to(c, :modulo)
    assert_not_respond_to(c, :remainder)
    assert_not_respond_to(c, :round)
    assert_not_respond_to(c, :step)
    assert_not_respond_to(c, :tunrcate)

    assert_not_respond_to(c, :positive?)
    assert_not_respond_to(c, :negative?)
    assert_not_respond_to(c, :sign)

    assert_not_respond_to(c, :quotient)
    assert_not_respond_to(c, :quot)
    assert_not_respond_to(c, :quotrem)

    assert_not_respond_to(c, :gcd)
    assert_not_respond_to(c, :lcm)
    assert_not_respond_to(c, :gcdlcm)

    (Comparable.instance_methods(false) - Complex.instance_methods(false)).each do |n|
      assert_not_respond_to(c, n, "Complex##{n}")
    end
