      -> do
        [:a, :b].to_h { |k| "not-array" }
      end.should.raise(TypeError, /wrong element type String at 0/)
