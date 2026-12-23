      e = Exception.new
      e.message.should == 'Exception'

      def e.backtrace; []; end
      e.message.should == 'Exception'
