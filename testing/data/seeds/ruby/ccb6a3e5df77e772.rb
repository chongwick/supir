      -> do
        { a: 1, b: 2 }.to_h { |k, v| "not-array" }
      end.should.raise(TypeError, /wrong element type String/)
