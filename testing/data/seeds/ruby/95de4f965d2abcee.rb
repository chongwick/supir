  class N < Numeric
    def real? = true
    def coerce(o) = [self, self]
    def to_f = 1.0
    def *(o) = (sleep 0.001; 2)
    def +(o) = 3
  end
  8.times.map { Ractor.new { 25.times { Complex.polar(N.new, 2) } } }.each(&:join)
  :ok
