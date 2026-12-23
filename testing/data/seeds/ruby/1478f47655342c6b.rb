      obj = Object.new

      def obj.deconstruct
        ""
      end

      -> {
        case obj
        in Object[]
        else
        end
      }.should.raise(TypeError, /deconstruct must return Array/)
