      obj = Object.new

      def obj.deconstruct
        [1]
      end

      case obj
      in Object[0]
        true
      else
        false
      end.should == false
