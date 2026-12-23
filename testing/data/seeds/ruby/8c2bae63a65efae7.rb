    klass = Class.new do
      def self.const_missing(name)
        "Found:#{name}"
      end
      private_class_method :const_missing
    end
    klass::Hello.should == 'Found:Hello'
