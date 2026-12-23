      case [[1], ["2"]]
      in [[0] | nil, _]
        false
      in [[1], [1]]
        false
      in [[1], [2 | "2"]]
        true
      end.should == true

      case [1, 2]
      in [0, _] | {a: 0}
        false
      in {a: 1, b: 2} | [1, 2]
        true
      end.should == true
