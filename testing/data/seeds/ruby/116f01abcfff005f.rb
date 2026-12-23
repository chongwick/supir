    Encoding.list.each do |enc|
      Encoding.name_list.include?(enc.name).should == true
    end
