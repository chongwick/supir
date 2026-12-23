    thread_group = ThreadGroup.new
    thread_group.enclose
    thread_group.enclosed?.should == true
