  class H < Hash
    def initialize_copy(*) = (sleep 0.001; super)
  end
  8.times.map { Ractor.new { 50.times { Fiber.new(storage: H.new) {}.resume } } }.each(&:join)
  :ok
