    symbol = "symbol_specs_#{rand(5_000_000)}".to_sym
    Symbol.all_symbols.should.include?(symbol)
