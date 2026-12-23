    Encoding.list.each do |e|
      e.should == Encoding.find(e.name)
    end
