    def inner; yield end
    def block_only(&); inner(&) end

    block_only { 1 }.should == 1
