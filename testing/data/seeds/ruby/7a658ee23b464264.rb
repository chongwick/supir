      case [0, [2, 4, 6], [3, 9, 27], [4, 16, 64]]
      in [*pre, [*, 9, a], *post]
        [pre, post, a]
      else
        false
      end.should == [[0, [2, 4, 6]], [[4, 16, 64]], 27]
