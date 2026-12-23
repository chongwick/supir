      -> do
        ENV.to_h { |k, v| [k, v.upcase, 1] }
      end.should.raise(ArgumentError, /element has wrong array length/)

      -> do
        ENV.to_h { |k, v| [k] }
      end.should.raise(ArgumentError, /element has wrong array length/)
