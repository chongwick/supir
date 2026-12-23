  long = Ractor.new { Ractor.receive }
  20.times do
    Ractor.new(long) { |t| t.monitor(Ractor::Port.new) }.value
    GC.start
  end
  long.send(:bye)
  long.join
  'ok'
