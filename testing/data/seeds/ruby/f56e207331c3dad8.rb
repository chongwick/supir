    -> do
      Encoding::Converter.new("us-ascii", "utf-8", replace: false)
    end.should.raise(TypeError)
