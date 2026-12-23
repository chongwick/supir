  m = Thread::Mutex.new
  Thread.new { m.lock }; m.lock
  :ok
