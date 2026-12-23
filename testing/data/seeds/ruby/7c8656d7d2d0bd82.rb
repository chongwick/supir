    -> {
      :"#{(+"\xFF").force_encoding(Encoding::UTF_8)}"
    }.should.raise(EncodingError, 'invalid symbol in encoding UTF-8 :"\xFF"')

    -> {
      %I[#{(+"\xFF").force_encoding(Encoding::UTF_8)}]
    }.should.raise(EncodingError, 'invalid symbol in encoding UTF-8 :"\xFF"')
