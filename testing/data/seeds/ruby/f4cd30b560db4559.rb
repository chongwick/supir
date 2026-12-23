    o = Object.new
    sc = o.singleton_class

    class << o
      private
      def foo; end
    end

    sc.private_instance_methods(false).should.include?(:foo)

    class << o
      def foo; end
    end

    sc.private_instance_methods(false).should_not.include?(:foo)
    sc.should.method_defined?(:foo)
