      -> do
        { a: 1, b: 2 }.to_h { |k, v| [k.to_s, v*v, 1] }
      end.should.raise(ArgumentError, /element has wrong array length/)

      -> do
        { a: 1, b: 2 }.to_h { |k, v| [k] }
      end.should.raise(ArgumentError, /element has wrong array length/)
