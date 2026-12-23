      case {}
      in {**nil}
        true
      else
        false
      end.should == true

      case {a: 1}
      in {**nil}
        true
      else
        false
      end.should == false
