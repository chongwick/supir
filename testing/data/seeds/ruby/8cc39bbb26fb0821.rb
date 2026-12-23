    Encoding.list.to_a.select {|e| e.dummy? }.each do |enc|
      enc.inspect.should =~ /#<Encoding:#{enc.name} \(dummy\)>/
    end
