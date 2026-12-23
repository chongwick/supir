      Encoding.list.to_a.reject {|e| e.dummy? }.each do |enc|
        enc.inspect.should =~ /#<Encoding:#{enc.name}>/
      end
