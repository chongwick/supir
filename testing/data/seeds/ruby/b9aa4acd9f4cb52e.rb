    a = 0
    b = 3.times do |i|
      2.times { a += 1 }
    end
    a.should == 6
    b.should == 3
