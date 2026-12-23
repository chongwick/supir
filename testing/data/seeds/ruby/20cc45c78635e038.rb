  m = Thread::Mutex.new
  Thread.new { m.lock }.join; m.lock
  :ok
