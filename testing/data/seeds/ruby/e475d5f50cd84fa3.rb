      case 0
      in 0 unless true
        true
      else
        false
      end.should == false

      case 0
      in 0 unless false
        true
      else
        false
      end.should == true
