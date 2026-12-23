      case [0, 1, 2, 3]
      in [0, 1, ]
        true
      end.should == true

      case [0, 1, 2, 3]
      in 0, 1,;
        true
      end.should == true
