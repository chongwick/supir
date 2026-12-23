      case 0
      in 0 if false
        true
      else
        false
      end.should == false

      case 0
      in 0 if true
        true
      else
        false
      end.should == true
