      obj = Object.new
      obj.should_receive(:respond_to?).with(:deconstruct_keys)

      case obj
      in Object[a: 1]
        true
      else
        false
      end.should == false
