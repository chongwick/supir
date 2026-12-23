    Encoding.name_list.each do |name|
      e = Encoding.find(name) or next
      aliases = Encoding.aliases.select{|a,n| n == name}.keys
      names = e.names
      aliases.each {|a| names.include?(a).should == true}
    end
