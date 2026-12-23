    exc = Errno::EINVAL.new('custom message')
    exc.should.instance_of?(Errno::EINVAL)
    exc.errno.should == Errno::EINVAL::Errno
    exc.message.should == "Invalid argument - custom message"
