    assert_nothing_raised(ArgumentError) {
      assert_equal(nil, Rational("5/3x", exception: false))
    }
    assert_nothing_raised(ZeroDivisionError) {
      assert_equal(nil, Rational("1/0", exception: false))
    }
    assert_nothing_raised(TypeError) {
      assert_equal(nil, Rational(nil, exception: false))
    }
    assert_nothing_raised(TypeError) {
      assert_equal(nil, Rational(Object.new, exception: false))
    }
    assert_nothing_raised(TypeError) {
      assert_equal(nil, Rational(1, nil, exception: false))
    }
    assert_nothing_raised(TypeError) {
      assert_equal(nil, Rational(1, Object.new, exception: false))
    }

    bug12485 = '[ruby-core:75995] [Bug #12485]'
    assert_nothing_raised(RuntimeError, bug12485) {
      o = Object.new
      def o.to_int; raise; end
      assert_equal(nil, Rational(o, exception: false))
    }
    assert_nothing_raised(RuntimeError, bug12485) {
      o = Object.new
      def o.to_int; raise; end
      assert_equal(nil, Rational(1, o, exception: false))
    }

    o = Object.new;
    def o.to_r; raise; end
    assert_nothing_raised(RuntimeError) {
      assert_equal(nil, Rational(o, exception: false))
    }
    assert_nothing_raised(TypeError) {
      assert_equal(nil, Rational(1, o, exception: false))
    }
