  class Z < Numeric
    def ==(o) = (sleep 0.001; true)
  end
  8.times.map { Ractor.new { 50.times { Complex(1, 2) ** Z.new } } }.each(&:join)
  :ok
