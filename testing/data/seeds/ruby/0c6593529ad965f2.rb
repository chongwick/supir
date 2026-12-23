    c = Class.new do
      def register(a, b, c)
      end
    end
    m = c.new.method(:register)

    -> do
      { 1 => 'a', 2 => 'b' }.map(&m)
    end.should.raise(ArgumentError)
