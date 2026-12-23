    Encoding.aliases.values.each do |enc_alias|
      Encoding.list.include?(Encoding.find(enc_alias)).should == true
    end
