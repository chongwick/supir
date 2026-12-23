    IO::EAGAINWaitWritable.superclass.should == Errno::EAGAIN
    IO::EAGAINWaitWritable.ancestors.should.include? IO::WaitWritable
