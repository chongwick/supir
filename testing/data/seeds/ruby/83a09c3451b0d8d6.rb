    Encoding.list.reject(&:ascii_compatible?).reject(&:dummy?).each do |encoding|
      sym = "foo".encode(encoding).to_sym
      sym.inspect.should == ':"foo"'
    end
