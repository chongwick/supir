    -> do
      Encoding::Converter.search_convpath(Encoding::BINARY, Encoding::Emacs_Mule)
    end.should.raise(Encoding::ConverterNotFoundError)
