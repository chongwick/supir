  r = Ractor.new do
    Ractor.receive
  end

  leaf = +"leaf"
  moved = r.send([leaf, leaf], move: true).value
  moved[0].equal?(moved[1])
