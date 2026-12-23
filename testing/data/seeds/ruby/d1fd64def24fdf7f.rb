    Encoding.name_list.each do |name|
      e = Encoding.find(name) or next
      e.names.first.should == e.name
    end
