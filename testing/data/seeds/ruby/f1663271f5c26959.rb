    c = Class.new do
      def foo
      end
    end
    m = c.new.method(:foo)

    -> {
      Class.new { define_method :bar, m }
    }.should.raise(TypeError)
