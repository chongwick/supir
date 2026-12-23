      case {a: [3, 9, 27]}
      in {a: [*, 9, *post]}
        post
      else
        false
      end.should == [27]
