    c = Class.new do
      def a; end
      private def b; end

      define_method(:b, instance_method(:b))
      private
      define_method(:a, instance_method(:a))
    end
    assert_equal([:b], c.public_instance_methods(false))
    assert_equal([:a], c.private_instance_methods(false))
