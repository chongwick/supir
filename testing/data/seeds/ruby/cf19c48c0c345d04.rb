      object = Object.new
      def object.to_int() raise NoMethodError; end

      -> { Rational(object) }.should.raise(TypeError)
      -> { Rational(object, 1) }.should.raise(TypeError)
      -> { Rational(1, object) }.should.raise(TypeError)
