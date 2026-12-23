      case [0, 1, 2]
      in 0, 1, 2
        true
      end.should == true

      case [0, 1, 2]
      in 0, a, 2
        a
      end.should == 1

      case [0, 1, 2]
      in 0, *rest
        rest
      end.should == [1, 2]
