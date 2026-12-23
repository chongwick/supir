    thread = Thread.new {}.join
    thread[:value] = 1
    thread[:value] = nil

    thread.key?(:value).should == false
    thread.keys.should_not.include?(:value)
