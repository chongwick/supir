  Ractor.new do
    r, w = IO.pipe
    waiters = 3.times.map { Thread.new { r.wait_readable } }
    sleep 0.5
    w.write('x')
    woken = waiters.count { |t| t.join(5) }
    waiters.each(&:kill)
    woken == 3 ? 'ok' : "only #{woken} of 3 waiters were woken"
  end.value
