    Encoding.aliases.keys.each do |enc_alias|
      Encoding.name_list.include?(enc_alias).should == true
    end
