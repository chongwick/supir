  class N
    def to_int = (sleep 0.001; 3)
  end
  8.times.map { Ractor.new { 50.times { [1, 2, 3, 4].first(N.new) } } }.each(&:join)
  :ok
