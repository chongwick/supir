    -> do
      Encoding::Converter.new("us-ascii", "utf-8", replace: 1)
    end.should.raise(TypeError)
