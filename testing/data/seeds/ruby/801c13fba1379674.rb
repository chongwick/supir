      case [0, 1, 2, 3, 4]
      in [*pre, 2, *post]
        [pre, post]
      else
        false
      end.should == [[0, 1], [3, 4]]
