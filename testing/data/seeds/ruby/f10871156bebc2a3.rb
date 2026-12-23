    if Errno::EAGAIN.equal? Errno::EWOULDBLOCK
      IO::EAGAINWaitWritable.should.equal? IO::EWOULDBLOCKWaitWritable
    else
      IO::EAGAINWaitWritable.should_not.equal? IO::EWOULDBLOCKWaitWritable
    end
