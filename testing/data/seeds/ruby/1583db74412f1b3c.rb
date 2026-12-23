  class BlockIseqDuality
    prepend(Module.new do
      def itself
        nested = -> { "block->" + super() }
        @singleton_itself.define_singleton_method(:itself, &nested)
        nested
      end
    end)

    attr_reader :singleton_itself
    def initialize = (@singleton_itself = "singleton#itself")

    def itself = "A#itself"
  end

  tester = BlockIseqDuality.new
  super_lambda = tester.itself
  super_lambda.call # warmup
  [super_lambda.call, tester.singleton_itself.itself]
