      obj = Object.new

      def obj.deconstruct_keys(*)
        {"a" => 1}
      end

      case obj
      in Object[a: 1]
        true
      else
        false
      end.should == false
