      obj = Object.new

      def obj.deconstruct
        [0, 1]
      end

      case obj
      in [Integer, Integer]
        true
      end.should == true
