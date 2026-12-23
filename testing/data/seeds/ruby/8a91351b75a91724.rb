    exc = Errno::EINVAL.new
    exc.should.instance_of?(Errno::EINVAL)
    exc.errno.should == Errno::EINVAL::Errno
    exc.message.should == "Invalid argument"
