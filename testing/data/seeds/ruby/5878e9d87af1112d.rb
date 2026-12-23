    a = [false]
    b = 1.times do |i|
      while true
        a.shift or break
      end
    end
    a.should == []
    b.should == 1
