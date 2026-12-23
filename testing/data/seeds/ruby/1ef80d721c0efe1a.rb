  r = Ractor.new do
    msg = Ractor.receive
  end
  r.send 'ok'
  r.value
