      obj = Object.new

      def obj.deconstruct_keys(*)
        ""
      end

      -> {
        case obj
        in Object[a: 1]
        end
      }.should.raise(TypeError, /deconstruct_keys must return Hash/)
