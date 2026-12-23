    IO::EWOULDBLOCKWaitWritable.superclass.should == Errno::EWOULDBLOCK
    IO::EAGAINWaitWritable.ancestors.should.include? IO::WaitWritable
