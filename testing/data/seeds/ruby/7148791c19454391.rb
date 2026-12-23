  class A < Numeric
    def real? = true
    def -@ = self
    def -(o) = (sleep 0.001; 5)
  end
  class B < Numeric
    def real? = true
    def -@ = Complex(1, 2)
  end
  8.times.map { Ractor.new { 50.times { Complex.rect(A.new, B.new).conjugate } } }.each(&:join)
  :ok
