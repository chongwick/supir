      Encoding.list.to_a.reject {|e| e.dummy? }.each do |enc|
        if enc.name == "ASCII-8BIT"
          enc.inspect.should == "#<Encoding:BINARY (ASCII-8BIT)>"
        else
          enc.inspect.should =~ /#<Encoding:#{enc.name}>/
        end
      end
