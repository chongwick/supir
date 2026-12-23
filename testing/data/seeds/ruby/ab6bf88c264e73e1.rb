  class SlowKey
    def hash = (sleep 0.001; raise "boom")
  end
  8.times.map { Ractor.new { h = {}; 50.times { (h[SlowKey.new] = 1) rescue nil } } }.each(&:join)
  :ok
