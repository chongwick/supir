    bug11096 = '[ruby-core:68984] [Bug #11096]'

    o = Object.new
    class << o
      private
      def foo; 42; end
      def [](i); 42; end
      def foo=(a); 42; end
      def []=(i, a); 42; end
    end

    assert_raise(NoMethodError, bug11096) {
      o.instance_eval {o.foo = 1}
    }
    assert_nothing_raised(NoMethodError, bug11096) {
      assert_equal(1, o.instance_eval {self.foo = 1})
    }

    assert_raise(NoMethodError, bug11096) {
      o.instance_eval {o[0] = 1}
    }
    assert_nothing_raised(NoMethodError, bug11096) {
      assert_equal(1, o.instance_eval {self[0] = 1})
    }

    assert_nothing_raised(NoMethodError, bug11096) {
      o.instance_eval {self.foo += 1}
    }
    assert_nothing_raised(NoMethodError, bug11096) {
      o.instance_eval {self.foo &&= 1}
    }

    assert_nothing_raised(NoMethodError, bug11096) {
      o.instance_eval {self[0] += 1}
    }
    assert_nothing_raised(NoMethodError, bug11096) {
      o.instance_eval {self[0] &&= 1}
    }
