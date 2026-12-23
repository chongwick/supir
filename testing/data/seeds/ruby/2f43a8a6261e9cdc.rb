      -> do
        ENV.to_h { |k, v| "not-array" }
      end.should.raise(TypeError, /wrong element type String/)
