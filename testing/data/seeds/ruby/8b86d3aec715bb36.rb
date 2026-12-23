    m1 = Module.new do
      def other_foo(other)
        other.foo
      end

      protected
      def foo
        :ok
      end
    end
    m2 = Module.new
    c1 = Class.new { include m2 }
    c2 = Class.new { include m2 }
    m2.include(m1)

    assert_equal :ok, c1.new.other_foo(c2.new)
