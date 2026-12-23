  class N < Numeric
    def real? = true
    def <(o) = (sleep 0.001; true)
    def -@ = 3
  end
  8.times.map { Ractor.new { 50.times { Complex.rect(N.new, 0) ** 2 } } }.each(&:join)
  :ok
