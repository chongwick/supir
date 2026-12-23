    raiser = Class.new do
      def freeze
        raise "boom"
      end
    end
    10.times do
      set = Set.new([raiser.new])
      e = assert_raise_with_message(Ractor::Error, /raised calling #freeze/) { Ractor.make_shareable(set) }
      assert_instance_of RuntimeError, e.cause
      assert_equal "boom", e.cause.message
      refute Ractor.shareable?(set), "despite raising, the Set became shareable"
    end
    GC.start
