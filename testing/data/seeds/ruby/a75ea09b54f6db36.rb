    assert_raise(ArgumentError) {
      Float(".", exception: true)
    }
    assert_nothing_raised(ArgumentError) {
      assert_equal(nil, Float(".", exception: false))
    }
    assert_raise(RangeError) {
      Float(1i, exception: true)
    }
    assert_nothing_raised(RangeError) {
      assert_equal(nil, Float(1i, exception: false))
    }
    assert_raise(TypeError) {
      Float(nil, exception: true)
    }
    assert_nothing_raised(TypeError) {
      assert_equal(nil, Float(nil, exception: false))
    }
    assert_nothing_raised(TypeError) {
      assert_equal(nil, Float(:test, exception: false))
    }
    assert_nothing_raised(TypeError) {
      assert_equal(nil, Float(Object.new, exception: false))
    }
    assert_nothing_raised(TypeError) {
      o = Object.new
      def o.to_f; 3.14; end
      assert_equal(3.14, Float(o, exception: false))
    }
    assert_nothing_raised(RuntimeError) {
      o = Object.new
      def o.to_f; raise; end
      assert_equal(nil, Float(o, exception: false))
    }
