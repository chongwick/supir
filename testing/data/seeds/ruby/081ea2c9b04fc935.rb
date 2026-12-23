      case [0, 1, 2, 3]
      in [0, 1, *post]
        post
      else
        false
      end.should == [2, 3]
