    Encoding::Converter.asciicompat_encoding(Encoding.find("ISO-2022-JP")).should ==
      Encoding::Converter.asciicompat_encoding("ISO-2022-JP")
