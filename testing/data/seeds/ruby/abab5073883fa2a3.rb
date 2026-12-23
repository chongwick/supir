    bug21256 = '[ruby-core:121592] [Bug #21256]'

    a = Class.new do
      define_method(:foo) { it }
    end
    b = Class.new(a) do
      def foo(*args) = super
    end

    assert_equal(1, b.new.foo(1), bug21256)
