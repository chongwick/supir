    def inner; yield end
    def no_kw(arg1, **nil, &); inner(&) end

    no_kw(:a) { 1 }.should == 1
