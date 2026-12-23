    if Errno::EAGAIN.equal? Errno::EWOULDBLOCK
      IO::EAGAINWaitReadable.should.equal? IO::EWOULDBLOCKWaitReadable
    else
      IO::EAGAINWaitReadable.should_not.equal? IO::EWOULDBLOCKWaitReadable
    end
