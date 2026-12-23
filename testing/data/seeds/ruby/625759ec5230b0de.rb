      obj = Object.new

      def obj.deconstruct_keys(*)
        {a: 1}
      end

      case obj
      in {a: 1}
        true
      end.should == true
