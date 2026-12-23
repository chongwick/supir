      case [0, 1, 2]
      in [0, _x, _x]
        true
      end.should == true

      case {a: 0, b: 1, c: 2}
      in {a: 0, b: _x, c: _x}
        true
      end.should == true
