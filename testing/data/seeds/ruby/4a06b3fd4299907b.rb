begin
    c = Class.new(Errno::ENOENT)
    raise c, "custom message"
  rescue => e
    e.message.should == "No such file or directory - custom message"
end
