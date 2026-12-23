      klass = Data.define(:amount) do
        def initialize(amount:, &block)
          super(amount: block.call(amount))
        end
      end

      klass.new(1) { |amount| amount * 2 }.amount.should == 2
      klass.new(amount: 1) { |amount| amount * 2 }.amount.should == 2
      klass[1] { |amount| amount * 2 }.amount.should == 2
      klass[amount: 1] { |amount| amount * 2 }.amount.should == 2
