    c = Class.new do
      def foo; end
    end

    object = c.new
    object.singleton_class.class_eval do
      private
      define_method(:bar, c.new.method(:foo))
    end

    -> { object.bar }.should.raise(NoMethodError)
