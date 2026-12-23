    -> do
      Encoding::Converter.new "utf-8", "utf-8"
    end.should.raise(Encoding::ConverterNotFoundError)
