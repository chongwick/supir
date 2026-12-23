    a = []
    3.times do |i|
      next if i == 1
      a << i
    end
    a.should == [0, 2]
