    IO::EAGAINWaitReadable.superclass.should == Errno::EAGAIN
    IO::EAGAINWaitReadable.ancestors.should.include? IO::WaitReadable
