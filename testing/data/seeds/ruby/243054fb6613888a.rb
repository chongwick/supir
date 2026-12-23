    invalid_utf8 = "\xC3"
    invalid_utf8.should_not.valid_encoding?
    -> {
      invalid_utf8.to_sym
    }.should.raise(EncodingError, 'invalid symbol in encoding UTF-8 :"\xC3"')
