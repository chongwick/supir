  class N
    def to_int = (sleep 0.001; 3)
  end
  8.times.map { Ractor.new { 25.times { Rational(N.new, N.new) } } }.each(&:join)
  :ok
