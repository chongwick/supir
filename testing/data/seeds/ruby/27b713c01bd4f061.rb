  class N
    def to_int = (sleep 0.001; 3)
  end
  8.times.map { Ractor.new { 50.times { "ab" * N.new } } }.each(&:join)
  :ok
