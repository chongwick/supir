      case [0, {a: 42, b: [0, 1]}, {a: 42, b: [1, 2]}]
      in [*, {a:, b: [1, c]}, *]
        [a, c]
      else
        false
      end.should == [42, 2]
