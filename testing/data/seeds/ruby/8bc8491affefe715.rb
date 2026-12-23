    ec = Encoding::Converter.new('ascii', 'utf-8')
    str = 'glark'.dup.force_encoding('SJIS')
    ec.convert(str).encoding.should == Encoding::UTF_8
