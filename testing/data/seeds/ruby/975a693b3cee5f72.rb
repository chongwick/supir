      case [0, [2, 4, 6], [3, 9, 27], [4, 16, 64]]
      in [_, _, [*, 9, *], *post]
        post
      else
        false
      end.should == [[4, 16, 64]]
