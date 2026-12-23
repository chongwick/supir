    ec = Encoding::Converter.new('UTF-8', Encoding.find('macCyrillic'))
    ec.finish
    -> { ec.convert("\u{65}") }.should.raise(ArgumentError)
