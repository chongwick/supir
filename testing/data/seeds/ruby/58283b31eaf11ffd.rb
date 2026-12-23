      obj = Object.new
      obj.should_receive(:respond_to?).with(:deconstruct)

      case obj
      in Object[]
        true
      else
        false
      end.should == false
