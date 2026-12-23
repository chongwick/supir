  class A
    def initialize(slow) = @slow = slow
    def to_ary = (sleep 0.001 if @slow; [1, 2, 3])
  end
  8.times.map { Ractor.new { 2.times { Array.new(200) { A.new(it == 0) }.transpose } } }.each(&:join)
  :ok
