      case {a: 0, b: 1}
      in a: 0, b: 1
        true
      end.should == true

      case {a: 0, b: 1}
      in a: a, b: b
        [a, b]
      end.should == [0, 1]

      case {a: 0, b: 1, c: 2}
      in a: 0, **rest
        rest
      end.should == {b: 1, c: 2}
