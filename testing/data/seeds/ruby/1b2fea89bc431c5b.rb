    Encoding.list.each do |enc|
      Encoding.find(enc.name).should == enc
    end
