      def foo
        [ 1 ].each do
          begin
            raise StandardError.new('err')
          rescue => e
            $!.should == e
            return
          end
        end
      end

      foo
      $!.should == nil
