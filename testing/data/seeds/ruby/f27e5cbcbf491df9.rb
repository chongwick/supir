    ec = Encoding::Converter.new('ascii', 'utf-8')
    ec.convert('glark').should.instance_of?(String)
