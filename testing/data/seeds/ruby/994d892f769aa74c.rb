      def hello; end
      method("hello").to_proc.to_s.encoding.should == Encoding::BINARY
