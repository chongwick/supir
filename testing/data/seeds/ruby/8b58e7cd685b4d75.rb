      eval(<<~RUBY).should == 1
      def m
        a = if false # using false to make it clear that's not checked for
          42
        else
          return 1
        end
        a
      end
      m
      RUBY

      eval(<<~RUBY).should == 1
      def m
        a = if true # using true to make it clear that's not checked for
          return 1
        else
          42
        end
        a
      end
      m
      RUBY
