      case {a: 0, b: 1, c: 2}
      in {a: 0, **rest}
        rest
      end.should == {b: 1, c: 2}
