  class Slow
    def inspect = (sleep 0.001; raise "boom")
  end
  8.times.map { Ractor.new { 50.times { [Slow.new].inspect rescue nil } } }.each(&:join)
  :ok
