    m1 = Module.new
    m2 = Module.new
    m3 = Module.new do
      include m2
    end
    m2.include m1 # should be after m3 includes m2

    m3.ancestors.should == [m3, m2, m1]
