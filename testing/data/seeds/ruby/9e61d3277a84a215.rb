    def inner; yield end
    def pos(arg1, &); inner(&) end

    pos(:a) { 1 }.should == 1
