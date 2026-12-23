      -> do
        [:a, :b].to_h { |k| [k, k.to_s, 1] }
      end.should.raise(ArgumentError, /wrong array length at 0/)

      -> do
        [:a, :b].to_h { |k| [k] }
      end.should.raise(ArgumentError, /wrong array length at 0/)
