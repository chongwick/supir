  long = Ractor.new { Ractor.receive }
  Ractor.new(long) { |t| t.monitor(Ractor::Port.new) }.value
  GC.start
  'ok'
