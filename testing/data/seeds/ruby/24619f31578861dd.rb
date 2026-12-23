    def inner; yield end
    def pos_kwrest(arg1, **kw, &); inner(&) end

    pos_kwrest(:a, arg: 3) { 1 }.should == 1
