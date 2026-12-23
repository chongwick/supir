  class E < StandardError
    def exception(*) = (sleep 0.001; self)
  end
  8.times.map { Ractor.new { 50.times { raise E.new rescue nil } } }.each(&:join)
  :ok
