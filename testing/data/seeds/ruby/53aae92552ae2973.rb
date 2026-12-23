  class F
    def self.to_s = (sleep 0.001; "F")
    def self.inspect = (sleep 0.001; "F")
  end
  8.times.map do
    Ractor.new do
      50.times do
        F.new.freeze.instance_variable_set(:@a, 1)
      rescue FrozenError
      end
    end
  end.each(&:join)
  :ok
