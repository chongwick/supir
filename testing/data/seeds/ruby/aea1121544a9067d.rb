    klass = Class.new do
      def overridden; end
    end
    sub = Class.new(klass) do
      def overridden; end
    end
    object = sub.new
    method = object.method(:overridden)

    klass.class_eval { undef :overridden }

    method.super_method.should == nil
