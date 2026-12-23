      case {a: 0, b: 1}
      in Hash(a:, b:)
        [a, b]
      end.should == [0, 1]

      a = b = nil

      case {a: 0, b: 1}
      in Hash[a:, b:]
        [a, b]
      end.should == [0, 1]

      a = b = nil

      case {a: 0, b: 1}
      in {a:, b:}
        [a, b]
      end.should == [0, 1]

      a = nil

      case {a: 0, b: 1, c: 2}
      in {a:, **rest}
        [a, rest]
      end.should == [0, {b: 1, c: 2}]

      a = b = nil

      case {a: 0, b: 1}
      in a:, b:
        [a, b]
      end.should == [0, 1]
