      case {a: 1, b: 2}
      in {a: 1, b: 2, **nil}
        true
      end.should == true

      case {a: 1, b: 2}
      in {a: 1, **nil}
        true
      else
        false
      end.should == false
