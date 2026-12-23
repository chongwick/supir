    klass = Class.new do
      def coerce(other)
        :incorrect
      end
    end

    bad_coercible = klass.new
    -> {
      4.2 <=> bad_coercible
    }.should.raise(TypeError, "coerce must return [x, y]")
