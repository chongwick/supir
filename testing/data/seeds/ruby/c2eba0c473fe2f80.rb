      c1 = Class.new
      obj = c1.new
      obj.should_not_receive(:deconstruct)

      case obj
      in String[1]
        true
      else
        false
      end.should == false
