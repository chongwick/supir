  class N
    def to_i = (sleep 0.001; 3)
  end
  8.times.map { Ractor.new { 50.times { Integer(N.new) } } }.each(&:join)
  :ok
