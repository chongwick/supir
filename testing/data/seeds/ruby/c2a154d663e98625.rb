  class N < Numeric
    def real? = (sleep 0.001; true)
  end
  8.times.map { Ractor.new { 50.times { Complex.polar(N.new) rescue nil } } }.each(&:join)
  :ok
