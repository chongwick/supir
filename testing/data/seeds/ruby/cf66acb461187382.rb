    m = Mutex.new
    locked = false
    th = Thread.start do
      m.lock
      locked = true
      m.sleep
    end
    Thread.pass until locked
    Thread.pass until th.stop?
    th.wakeup
    th.value.should.is_a?(Integer)
