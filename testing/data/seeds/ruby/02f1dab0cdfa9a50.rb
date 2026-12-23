    -> do
      Encoding::Converter.new("us-ascii", "utf-8", replace: true)
    end.should.raise(TypeError)
