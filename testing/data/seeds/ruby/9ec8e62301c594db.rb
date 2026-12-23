    if Errno::ENOTSUP::Errno == Errno::EOPNOTSUPP::Errno
      Errno::ENOTSUP.should == Errno::EOPNOTSUPP
    else
      Errno::ENOTSUP.should_not == Errno::EOPNOTSUPP
    end
