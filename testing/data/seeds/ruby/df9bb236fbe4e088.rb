      case [0, 1, 2]
      in [0, *rest]
        rest
      end.should == [1, 2]
