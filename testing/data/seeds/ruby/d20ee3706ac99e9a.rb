      object = Object.new
      def object.to_int; 2; end

      File.dirname("/a/b/c/d", object).should == '/a/b'
