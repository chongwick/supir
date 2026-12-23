      c1 = Class.new
      obj = c1.new
      obj.should_not_receive(:deconstruct_keys)

      case obj
      in String(a: 1)
        true
      else
        false
      end.should == false
