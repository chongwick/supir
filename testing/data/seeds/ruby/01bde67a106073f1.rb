    raiser = Class.new do
      def freeze
        raise Exception, "boom"
      end
    end
    10.times do
      set = Set.new([raiser.new])
      assert_raise_with_message(Exception, "boom") { Ractor.make_shareable(set) }
      refute Ractor.shareable?(set), "despite raising, the Set became shareable"
    end
    GC.start
