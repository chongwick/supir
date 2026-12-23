    Encoding.name_list.each do |name|
      e = Encoding.find(name) or next
      e.names.should.instance_of?(Array)
    end
