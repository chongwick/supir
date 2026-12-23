      case {a: {a: 1, b: 1}, b: {a: 1, b: 2}}
      in {a: {a: 0}}
        false
      in {a: {a: 1}, b: {b: 1}}
        false
      in {a: {a: 1}, b: {b: 2} }
        true
      end.should == true

      case [{a: 1, b: [1]}, {a: 1, c: ["2"]}]
      in [{a:, c:}, ]
        false
      in [{a: 1, b:}, {a: 1, c: [Integer]}]
        false
      in [_, {a: 1, c: [String]}]
        true
      end.should == true
