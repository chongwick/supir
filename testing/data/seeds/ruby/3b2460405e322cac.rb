    all_symbols = Symbol.all_symbols
    all_symbols.should.instance_of?(Array)
    all_symbols.each { |s| s.should.instance_of?(Symbol) }
