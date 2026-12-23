  Ractor.new do
    r, _w = IO.pipe
    first = Thread.new { r.wait_readable }
    sleep 0.5
    second = Thread.new { r.wait_readable }
    still_waiting = second.join(0.5).nil?
    first.kill
    second.kill
    still_waiting ? 'ok' : 'reported readable with nothing written'
  end.value
