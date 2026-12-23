    IO::EWOULDBLOCKWaitReadable.superclass.should == Errno::EWOULDBLOCK
    IO::EAGAINWaitReadable.ancestors.should.include? IO::WaitReadable
