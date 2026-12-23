    Encoding.aliases.keys.each do |enc_alias|
      Encoding.list.include?(enc_alias).should == false
    end
