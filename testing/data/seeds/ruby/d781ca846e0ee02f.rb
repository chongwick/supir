    ec = Encoding::Converter.new("sjis", "ascii")
    utf8_q = "\u{986}".dup.force_encoding('utf-8')
    ec.primitive_convert(utf8_q.dup, +"").should == :undefined_conversion
    -> { ec.replacement = utf8_q }.should.raise(Encoding::UndefinedConversionError)
