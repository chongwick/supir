    klass = Class.new do
      def self.allocate
        raise "allocate should not be called"
      end
    end

    instance = klass.new
    instance.should.is_a? klass
    instance.class.should.equal? klass
