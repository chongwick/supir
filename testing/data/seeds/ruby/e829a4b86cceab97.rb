  Ractor.new do
    r, w = IO.pipe
    waiter = Thread.new { r.wait_readable }
    sleep 0.5
    reader = Thread.new { r.read(1) }
    sleep 0.5
    w.write('x')
    got = reader.join(5) ? reader.value : :timeout
    waiter.kill
    got == 'x' ? 'ok' : got.inspect
  end.value
