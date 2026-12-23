begin
    thread = Thread.new { nil }
    thread_group = ThreadGroup.new
    thread_group.add(thread)
    thread.group.should == thread_group
  ensure
    thread.join if thread
end
