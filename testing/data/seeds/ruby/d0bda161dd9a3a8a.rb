    c0 = Class.new do
      def foo; end
      undef foo
    end

    _c1 = Class.new(c0)

    assert_raise(NoMethodError) do
      c0.new.foo
    end

    c0.class_eval do
      def foo; :ok; end
    end

    assert_equal :ok, c0.new.foo
