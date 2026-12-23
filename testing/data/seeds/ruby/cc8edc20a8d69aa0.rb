      obj = Object.new

      def obj.deconstruct
        Class.new(Array).new([0, 1])
      end

      case obj
      in [1, 2]
        false
      in [0, 1]
        true
      end.should == true
