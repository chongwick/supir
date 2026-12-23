    Encoding.name_list.each do |name|
      e = Encoding.find(name) or next
      e.names.each do |this_name|
        this_name.should.instance_of?(String)
      end
    end
