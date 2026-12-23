  r = Ractor.new do
    Ractor.receive
  end

  a = []
  a << a
  moved = r.send(a, move: true).value
  moved.equal?(moved[0])
