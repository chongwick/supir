    Encoding.list.select(&:dummy?).each do |encoding|
      sym = "abcd".dup.force_encoding(encoding).to_sym
      sym.inspect.should == ':"\x61\x62\x63\x64"'
    end
