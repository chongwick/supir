  class Eps < Numeric
    def real? = true
    def abs = self
    def zero? = false
    def coerce(o) = (sleep 0.001; [o, 1r / 1_000_000_000])
  end
  8.times.map { Ractor.new { 25.times { (3r / 7).rationalize(Eps.new) } } }.each(&:join)
  :ok
