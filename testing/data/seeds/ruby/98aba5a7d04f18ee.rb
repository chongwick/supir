r = Ractor.new do
  loop do
    Ractor::Port.new
  end
end

10.times do
  10_000.times do
    r.send(nil)
  end
  sleep(0.01)
end
:ok
