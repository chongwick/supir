    a = Array.new(3) do |i|
      break if i == 2
      i.to_s
    end

    a.should == nil
