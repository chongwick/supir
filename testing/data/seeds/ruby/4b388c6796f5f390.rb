    stringlike = Class.new do
      def to_str
        "abc"
      end
    end.new

    (/abc/ === stringlike).should == true
