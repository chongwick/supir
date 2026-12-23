    cls = Class.new do
      def respond_to_missing?(name, *)
        name == :foo or super
      end
      def method_missing
        :no_args
      end
    end
    m = cls.new.method(:foo)
    -> { m.call }.should.raise(ArgumentError)

    cls = Class.new do
      def respond_to_missing?(name, *)
        name == :bar or super
      end
      def method_missing(m)
        m
      end
    end
    m = cls.new.method(:bar)
    m.call.should == :bar
