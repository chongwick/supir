    c = Class.new(Thread) do
      def initialize
      end
    end

    -> {
      c.new
    }.should.raise(ThreadError)
