    ec = Encoding::Converter.new('UTF-8', Encoding.find('macCyrillic'))
    -> { ec.convert("\u{6543}".dup.force_encoding('UTF-8')) }.should.raise(Encoding::UndefinedConversionError)
