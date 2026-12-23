    bug12485 = '[ruby-core:75995] [Bug #12485]'
    o = Object.new
    def o.to_int; 1; end
    assert_equal(1, Rational(o, 1), bug12485)
    assert_equal(1, Rational(1, o), bug12485)
    assert_equal(1, Rational(o, o), bug12485)

    o = Object.new
    def o.to_r; 1/42r; end
    assert_equal(1/42r, Rational(o))
    assert_equal(1/84r, Rational(o, 2))
    assert_equal(42, Rational(1, o))
    assert_equal(1, Rational(o, o))

    o = Object.new
    def o.to_r; nil; end
    assert_raise(TypeError) { Rational(o) }
    assert_raise(TypeError) { Rational(o, 2) }
    assert_raise(TypeError) { Rational(1, o) }
    assert_raise(TypeError) { Rational(o, o) }

    o = Object.new
    def o.to_r; raise; end
    assert_raise(RuntimeError) { Rational(o) }
    assert_raise(RuntimeError) { Rational(o, 2) }
    assert_raise(RuntimeError) { Rational(1, o) }
    assert_raise(RuntimeError) { Rational(o, o) }

    assert_raise(ArgumentError){Rational()}
    assert_raise(ArgumentError){Rational(1,2,3)}

    bug16518 = "[ruby-core:96942] [Bug #16518]"
    cls = Class.new(Numeric) do
      def /(y); 42; end
      def to_r; 1r; end
      def to_int; 1; end
    end
    assert_equal(1/2r, Rational(cls.new, 2), bug16518)
