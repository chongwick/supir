      case [1, 1]
      in [n, ^n]
        n
      end.should == 1

      case [1, 2]
      in [n, ^n]
        true
      else
        false
      end.should == false
