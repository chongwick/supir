    exc = Errno::EINVAL.new('custom message', 'location')
    exc.should.instance_of?(Errno::EINVAL)
    exc.errno.should == Errno::EINVAL::Errno
    exc.message.should == "Invalid argument @ location - custom message"
