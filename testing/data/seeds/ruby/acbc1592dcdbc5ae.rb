    c = Class.new do
      class << self
        def foo
        end
      end
    end
    m = c.method(:foo).unbind

    -> {
      Class.new { define_method :bar, m }
    }.should.raise(TypeError, /can't bind singleton method to a different class/)
